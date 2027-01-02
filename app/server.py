"""Notes: a plain Markdown vault. HTTP and MCP use the same locked service.
Gateway owns owner authentication; this service enforces Host/Origin confinement.
"""
import hashlib
import json
import mimetypes
import os
import re
import secrets
import threading
import time
import uuid
from datetime import datetime, timezone, timedelta
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, quote, unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PORT = int(os.environ.get('PORT', '8799'))
VERSION = '0.1.0-alpha.42'
# Explicit allowlists replace development defaults, never silently re-add loopback.
HOSTS = set(filter(None, os.environ.get('WIZARD_TRUSTED_HOSTS', '').split(',')))
ORIGINS = set(filter(None, os.environ.get('WIZARD_TRUSTED_ORIGINS', '').split(',')))
MCP_TOKEN = ''
INTERNAL_HOST = f'wizard-notes:{PORT}'
WIKI = re.compile(r'\[\[([^\]\n]+)\]\]')

class Problem(Exception):
    def __init__(self, status, message): self.status, self.message = status, message

# Owner feature switches (wizard.app-switches/1, wizard-os docs/APP_SWITCHES.md). Off by default; state lives on the
# box in DATA/switches.json (outside the vault), so this page and the Tracker's Try it see one state.
SWITCHES = [
    {'id': 'tables-and-links', 'name': 'Tables and tidy links',
     'description': 'Pipe tables render as tables in Reading and Live Preview, and Live Preview shows only the text of a [text](url) link off the caret line.',
     'default': False, 'issues': ['humanitylabs-org/wizard-notes#17']},
    {'id': 'friendly-phone', 'name': 'Friendlier phone layout',
     'description': 'Labelled New note / Today / Search bar, row actions visible on touch screens, one-tap delete with Undo, one flat note menu and a desktop empty state.',
     'default': False, 'issues': ['humanitylabs-org/wizard-notes#19']},
]

def vault_status():
    """Which vault this run uses (notes#58, on for everyone): start.py picks it at startup from the Vault folder setting."""
    folder = os.environ.get('NOTES_VAULT_FOLDER','').strip() or None
    using = 'folder' if os.environ.get('NOTES_VAULT_IN_USE') == 'folder' else 'custom' if os.environ.get('NOTES_VAULT_DIR','').strip() else 'own'
    return {'folder':folder, 'using':using, 'problem':os.environ.get('NOTES_VAULT_PROBLEM') or None}

# Vault images Read view and Live Preview show (on for everyone since notes#33). No SVG: it can carry script if opened directly.
IMAGE_TYPES = {'.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.gif':'image/gif', '.webp':'image/webp', '.avif':'image/avif', '.bmp':'image/bmp'}
IMAGE_LIMIT = 25_000_000
IMAGE_INDEX_TTL = 30
# Pasted or dropped images (notes#92): the first bytes each image type starts with, so a file named .png really is one.
IMAGE_MAGIC = {'image/png':(b'\x89PNG\r\n\x1a\n',), 'image/jpeg':(b'\xff\xd8\xff',), 'image/gif':(b'GIF87a', b'GIF89a'), 'image/bmp':(b'BM',)}
ATTACHMENTS = 'Attachments'

def image_kind(data):
    for mime, starts in IMAGE_MAGIC.items():
        if data.startswith(starts): return mime
    if data[:4] == b'RIFF' and data[8:12] == b'WEBP': return 'image/webp'
    if data[4:8] == b'ftyp' and data[8:12] in {b'avif', b'avis'}: return 'image/avif'
    return None

class Vault:
    def __init__(self, data, root=None):
        self.switch_file = Path(data) / 'switches.json'
        # root: an existing folder chosen by the owner (NOTES_VAULT_DIR); default is the app-owned data/vault.
        self.root = Path(root) if root else Path(data) / 'vault'
        if root and not self.root.is_dir(): raise SystemExit(f'NOTES_VAULT_DIR {root} is not a folder; mount it first.')
        self.root.mkdir(parents=True, exist_ok=True)
        Path(data).mkdir(parents=True, exist_ok=True)
        self.lock = threading.RLock()
        self.cache = {}
        self._prune_switches()
        marker = Path(data) / '.initialized'
        if root is None and not marker.exists():
            if not any(self.root.iterdir()):
                (self.root / 'Inbox').mkdir()
                (self.root / 'Welcome.md').write_text('# A place to think\n\nNotes are plain Markdown files. Make folders, nest them, and organise them your way.\n\nConnect thoughts with [[Welcome]] or [[A new thought|a friendly label]]. Search finds titles and the words inside your notes.\n\nToday opens a daily note, dated in Bangkok. Everything stays in your vault, ready for Obsidian.\n', encoding='utf-8')
            marker.touch()

    def path(self, value, root=False):
        if not isinstance(value, str) or '\\' in value or '\x00' in value or len(value) > 1024:
            raise Problem(400, 'Invalid path.')
        if value == '' and root: return self.root
        parts = value.split('/')
        if any(not p or p.startswith('.') or any(ord(c) < 32 for c in p) or ':' in p or len(p.encode()) > 240 for p in parts):
            raise Problem(400, 'Use visible relative names without dot segments.')
        path = self.root
        for part in parts:
            path = path / part
            if path.is_symlink(): raise Problem(400, 'Symbolic links are not allowed.')
        if not path.resolve().is_relative_to(self.root.resolve()): raise Problem(400, 'Outside vault.')
        return path

    def note_path(self, value):
        p = self.path(value)
        if p.suffix != '.md': raise Problem(400, 'Notes must end in .md.')
        return p

    def read(self, path):
        with self.lock:
            p = self.note_path(path)
            if not p.is_file(): raise Problem(404, 'Note not found.')
            raw = p.read_bytes()
            return {'path':path, 'title':p.stem, 'content':raw.decode('utf-8'), 'rev':hashlib.sha256(raw).hexdigest()}

    def write(self, path, content='', rev=None, create=False, append=False):
        with self.lock:
            p = self.note_path(path)
            if not isinstance(content, str) or len(content.encode('utf-8')) > 2_000_000: raise Problem(400, 'Note must be text, at most 2 MB.')
            if not p.parent.is_dir(): raise Problem(404, 'Parent folder not found.')
            if p.exists():
                current = self.read(path)
                if create: raise Problem(409, 'A note already has that name.')
                if not rev or current['rev'] != rev: raise Problem(409, 'Note changed elsewhere. Re-read and reconcile before saving.')
                if append: content = current['content'] + content
            elif not create: raise Problem(404, 'Note not found. Create it explicitly.')
            temp = p.parent / ('.write-' + uuid.uuid4().hex)
            try:
                with temp.open('xb') as f:
                    f.write(content.encode('utf-8')); f.flush(); os.fsync(f.fileno())
                os.replace(temp, p)
                fd = os.open(p.parent, os.O_RDONLY)
                try: os.fsync(fd)
                finally: os.close(fd)
            finally:
                temp.unlink(missing_ok=True)
            return self.read(path)

    def mkdir(self, path):
        with self.lock:
            p = self.path(path)
            if p.exists(): raise Problem(409, 'That name already exists.')
            if not p.parent.is_dir(): raise Problem(404, 'Parent folder not found.')
            p.mkdir()
            return {'path':path}

    def move(self, source, target):
        with self.lock:
            a, b = self.path(source), self.path(target)
            if not a.exists(): raise Problem(404, 'Not found.')
            if a == b: return {'path':target}
            if b.exists(): raise Problem(409, 'That name already exists.')
            if not b.parent.is_dir(): raise Problem(404, 'Destination folder not found.')
            if a.is_file():
                self.note_path(source); self.note_path(target)
            if b.is_relative_to(a): raise Problem(400, 'Cannot move a folder into itself.')
            a.rename(b)
            return {'path':target}

    def trash_path(self, *parts):
        # Hidden trash paths cannot use path(); apply the same symlink/confinement gate here.
        # This checks the current disk state, not hostile concurrent filesystem changes.
        path = self.root
        for part in ('.trash', *parts):
            path = path / part
            if path.is_symlink(): raise Problem(400, 'Symbolic links are not allowed.')
        if not path.resolve().is_relative_to(self.root.resolve()): raise Problem(400, 'Outside vault.')
        return path

    def delete(self, path):
        with self.lock:
            p = self.path(path)
            if not p.exists(): raise Problem(404, 'Not found.')
            if p.is_file(): self.note_path(path)
            trash = self.trash_path()
            trash.mkdir(exist_ok=True)
            tid = uuid.uuid4().hex
            slot = self.trash_path(tid)
            slot.mkdir()
            self.trash_path(tid, 'original.json').write_text(json.dumps({'path':path}), encoding='utf-8')
            p.rename(self.trash_path(tid, p.name))
            return {'trashed':path, 'trash_id':tid}

    def restore(self, trash_id):
        with self.lock:
            if not isinstance(trash_id, str) or not re.fullmatch('[a-f0-9]{32}', trash_id): raise Problem(400, 'Invalid trash id.')
            slot = self.trash_path(trash_id)
            metadata = self.trash_path(trash_id, 'original.json')
            if not metadata.is_file(): raise Problem(404, 'Trash entry not found.')
            original = json.loads(metadata.read_text())['path']
            dest = self.path(original)
            if dest.exists(): raise Problem(409, 'Original name is occupied.')
            if not dest.parent.is_dir(): raise Problem(409, 'Restore the parent folder first.')
            self.trash_path(trash_id, dest.name).rename(dest)
            metadata.unlink(); slot.rmdir()
            return {'path':original}

    def index(self):
        result = []
        def scan(folder):
            try: entries = sorted(folder.iterdir(), key=lambda p: (not p.is_dir(), p.name.casefold(), p.name))
            except FileNotFoundError: return []
            children = []
            for p in entries:
                if p.name.startswith('.') or p.is_symlink(): continue
                rel = p.relative_to(self.root).as_posix()
                if p.is_dir(): children.append({'path':rel,'name':p.name,'type':'folder','modified':p.stat().st_mtime_ns,'children':scan(p)})
                elif p.suffix == '.md':
                    stat = p.stat(); stamp = (stat.st_mtime_ns, stat.st_size)
                    cached = self.cache.get(rel)
                    if not cached or cached[0] != stamp:
                        cached = (stamp, self.read(rel))
                        self.cache[rel] = cached
                    n = dict(cached[1], modified=stat.st_mtime_ns)
                    result.append(n)
                    children.append({'path':rel,'name':p.stem,'type':'note','modified':stat.st_mtime_ns})
            return children
        tree = scan(self.root)
        live = {n['path'] for n in result}
        self.cache = {k:v for k,v in self.cache.items() if k in live}
        return tree, result

    def tree(self):
        with self.lock: return {'children':self.index()[0]}

    def search(self, q=''):
        if not isinstance(q,str): raise Problem(400, 'Query must be text.')
        q = q.strip().casefold()
        with self.lock:
            notes = self.index()[1]
            out = []
            for n in notes:
                title, body = n['title'].casefold(), n['content'].casefold()
                if q and q not in title and q not in body: continue
                rank = 0 if title == q else 1 if title.startswith(q) else 2 if q in title else 3
                at = body.find(q) if q else 0
                start = max(0, at - 55)
                snippet = n['content'][start:start+180].replace('\n',' ')
                out.append({'path':n['path'],'title':n['title'],'snippet':('…' if start else '')+snippet,'rank':rank,'modified':n['modified']})
            out.sort(key=(lambda n:(n['rank'],n['title'].casefold(),n['path'])) if q else (lambda n:-n['modified']))
            return {'notes':out[:100]}

    def links(self, notes):
        # One lookup for resolving many links against the same index() snapshot (notes#99): path keys keep the
        # first note in index order and title keys the lowest path, the same notes resolve() picked by scanning.
        paths, titles = {}, {}
        for n in notes:
            paths.setdefault(n['path'].casefold(), n['path'])
            key = n['title'].casefold()
            if key not in titles or n['path'] < titles[key]: titles[key] = n['path']
        return paths, titles

    def resolve(self, target, current='', links=None):
        # links: a links() lookup to reuse; backlinks passes one so the vault is walked once, not once per link (notes#99).
        # Obsidian escapes the alias pipe inside tables: [[Note\|alias]].
        target = re.split(r'\\?\|', target)[0].split('#')[0].strip()
        if target.endswith('.md'): target = target[:-3]
        if target.startswith(('./', '../')):
            # Only explicit leading relative segments are interpreted. The ordinary
            # path gate still checks the suffix, current note and final destination.
            self.note_path(current)
            directory = current.split('/')[:-1]
            while target.startswith(('./', '../')):
                if target.startswith('./'): target = target[2:]
                else:
                    if not directory: raise Problem(400, 'Outside vault.')
                    directory.pop(); target = target[3:]
            candidate = '/'.join([*directory, target + '.md'])
            self.note_path(candidate)
            match = (links or self.links(self.index()[1]))[0].get(candidate.casefold())
            # Do not silently open a same-named note from another directory.
            # The legacy create sheet creates in the current folder, not this
            # explicit destination, so missing relative targets must not use it.
            if not match: raise Problem(404, 'Linked note not found.')
            return {'path':match}
        self.path(target + '.md')
        paths, titles = links or self.links(self.index()[1])
        local = ((current.rsplit('/',1)[0]+'/') if '/' in current else '') + target + '.md'
        for candidate in [local, target+'.md']:
            match = paths.get(candidate.casefold())
            if match: return {'path':match}
        return {'path':titles.get(target.casefold()),'target':target}

    def image(self, target, current=''):
        path, mime = self.image_file(target, current)
        return path.read_bytes(), mime

    def image_file(self, target, current=''):
        # A vault image for ![[photo.jpg]] / ![alt](photo.jpg), found like Obsidian: next to the note, then the
        # vault-relative path, then (bare names only) the shortest path with that file name. Every candidate goes
        # through path(): no dot segments, hidden names or symbolic links. Returns (file, mime); the caller reads
        # it outside the vault lock, so a page of photos loads in parallel (notes#53).
        if not isinstance(target, str) or not isinstance(current, str): raise Problem(400, 'Invalid path.')
        target = target.split('|')[0].split('#')[0].strip().lstrip('/')
        mime = IMAGE_TYPES.get(Path(target).suffix.lower())
        if not mime: raise Problem(400, 'Not an image.')
        directory = current.split('/')[:-1] if current else []
        if current: self.note_path(current)
        if target.startswith(('./', '../')):
            while target.startswith(('./', '../')):
                if target.startswith('./'): target = target[2:]
                else:
                    if not directory: raise Problem(400, 'Outside vault.')
                    directory.pop(); target = target[3:]
            candidates = ['/'.join([*directory, target])]
        else: candidates = ['/'.join([*directory, target]), target] if directory else [target]
        with self.lock:
            found = None
            for candidate in candidates:
                p = self.path(candidate)
                if p.is_file(): found = p; break
            if found is None and '/' not in target:
                self.path(target)
                found = self._named_image(target)
            if found is None: raise Problem(404, 'Image not found.')
        if found.stat().st_size > IMAGE_LIMIT: raise Problem(413, 'Image too large.')
        return found, IMAGE_TYPES.get(found.suffix.lower(), mime)

    def _named_image(self, name):
        # Bare-name lookup through a short-lived index of the vault's file names (notes#53): a note with many
        # ![[photo.jpg]] embeds walked the whole vault once per photo. The index is rebuilt when it is older than
        # IMAGE_INDEX_TTL seconds, or on a miss once it is over a second old, so a new or moved photo shows at once.
        index = getattr(self, '_image_index', None)
        for attempt in range(2):
            age = time.monotonic() - index[0] if index else None
            if index is None or age > IMAGE_INDEX_TTL or (attempt and age > 1):
                names = {}
                for folder, dirs, files in os.walk(self.root):
                    dirs[:] = [d for d in dirs if not d.startswith('.') and not (Path(folder)/d).is_symlink()]
                    for f in files: names.setdefault(f.casefold(), []).append(Path(folder)/f)
                index = self._image_index = (time.monotonic(), names)
            for m in sorted(index[1].get(name.casefold(), []), key=lambda m: (len(m.relative_to(self.root).parts), m.relative_to(self.root).as_posix())):
                try: p = self.path(m.relative_to(self.root).as_posix())
                except Problem: continue
                if p.is_file(): return p
        return None

    def attachment_folder(self, current=''):
        # Where a pasted image goes (notes#92): the folder an Obsidian notebook sets (.obsidian/app.json
        # attachmentFolderPath: "/" vault root, "./" or "./sub" next to the note, "Folder" a vault folder), else Attachments/.
        setting = None
        config = self.root / '.obsidian' / 'app.json'
        try:
            if not config.parent.is_symlink() and not config.is_symlink(): setting = json.loads(config.read_text(encoding='utf-8')).get('attachmentFolderPath')
        except (OSError, ValueError, AttributeError): setting = None
        if not isinstance(setting, str) or not setting.strip(): return ATTACHMENTS
        setting, here = setting.strip(), current.rsplit('/', 1)[0] if '/' in current else ''
        if setting.strip('/') == '': return ''
        if setting == '.' or setting.startswith('./'): return '/'.join(x for x in [here, setting[2:].strip('/')] if x)
        return setting.strip('/')

    def attach(self, data, name='', current=''):
        # Save a pasted or dropped image into the vault (notes#92) and return its embed. The file is checked by its
        # bytes (one of IMAGE_TYPES, at most IMAGE_LIMIT), never overwrites anything, and gets a name no other file in
        # the vault has, so the bare ![[name]] embed Obsidian writes always finds this file.
        if not isinstance(data, bytes) or not data: raise Problem(400, 'Send the image bytes.')
        if len(data) > IMAGE_LIMIT: raise Problem(413, 'That image is over 25 MB, too large to add.')
        kind = image_kind(data)
        if not kind: raise Problem(415, 'Notes can add PNG, JPEG, GIF, WebP, AVIF or BMP pictures; this file is not one.')
        if not isinstance(name, str) or not isinstance(current, str): raise Problem(400, 'Invalid name.')
        if current: self.note_path(current)
        name = re.sub(r'[\x00-\x1f\x7f\[\]#|^:\\/*?"<>]', ' ', name.replace('\\', '/').rsplit('/', 1)[-1])
        stem, ext = os.path.splitext(' '.join(name.split()).lstrip('. '))
        if IMAGE_TYPES.get(ext.lower()) != kind: ext = {'image/jpeg':'.jpg'}.get(kind, '.' + kind.split('/')[1])
        stem = stem.encode()[:180].decode('utf-8', 'ignore').strip() or 'Pasted image ' + datetime.now(timezone(timedelta(hours=7))).strftime('%Y%m%d%H%M%S')
        # Every file name in the vault, read before taking the lock so notes keep saving while a big vault is walked.
        taken = set()
        for root, dirs, files in os.walk(self.root):
            dirs[:] = [d for d in dirs if not d.startswith('.') and not (Path(root)/d).is_symlink()]
            taken.update(f.casefold() for f in files)
        with self.lock:
            folder = self.attachment_folder(current)
            try:
                if folder: self.path(folder)
            except Problem: folder = ATTACHMENTS
            at = ''
            for part in folder.split('/') if folder else []:
                at = at + '/' + part if at else part
                p = self.path(at)
                if not p.exists(): p.mkdir()
                elif not p.is_dir(): raise Problem(409, f'{at} is a file, not a folder.')
            final = stem + ext
            for i in range(1, 10_000):
                rel = '/'.join(x for x in [folder, final] if x)
                p = self.path(rel)
                if final.casefold() not in taken and not p.exists(): break
                final = f'{stem} {i}{ext}'
            else: raise Problem(409, 'That name already exists.')
            temp = p.parent / ('.write-' + uuid.uuid4().hex)
            try:
                with temp.open('xb') as f:
                    f.write(data); f.flush(); os.fsync(f.fileno())
                os.replace(temp, p)
            finally:
                temp.unlink(missing_ok=True)
            self._image_index = None
        return {'path':rel, 'name':final, 'embed':f'![[{final}]]', 'type':kind}

    def _saved_switches(self):
        try: saved = json.loads(self.switch_file.read_text(encoding='utf-8'))
        except (OSError, ValueError): return {}
        return saved if isinstance(saved, dict) else {}

    def _write_switches(self, saved):
        temp = self.switch_file.with_name('.switches.json.tmp')
        temp.write_text(json.dumps(saved), encoding='utf-8')
        os.replace(temp, self.switch_file)

    def _prune_switches(self):
        # Drop stored values for switches that no longer exist (the dropped reply-draft, notes#26; read-links, on for everyone since notes#34; read-images, since notes#33; notes-local-parity, since notes#70; notes-local-extras, since notes#73; auto-merge, folded into notes#73's merge; note-edge, on for everyone since notes#126).
        saved = self._saved_switches()
        known = {sw['id'] for sw in SWITCHES}
        kept = {k:v for k,v in saved.items() if k in known and isinstance(v, bool)}
        if kept != saved:
            with self.lock: self._write_switches(kept)

    def switch_on(self, switch_id):
        saved = self._saved_switches().get(switch_id)
        return saved if isinstance(saved, bool) else next(sw['default'] for sw in SWITCHES if sw['id'] == switch_id)

    def switches(self):
        saved = self._saved_switches()
        return {'contract':'wizard.app-switches/1','switches':[
            dict(sw, on=saved[sw['id']] if isinstance(saved.get(sw['id']), bool) else sw['default']) for sw in SWITCHES]}

    def set_switch(self, switch_id, on):
        if not isinstance(switch_id, str) or not isinstance(on, bool): raise Problem(400, 'Send {"id": "...", "on": true|false}.')
        known = {sw['id'] for sw in SWITCHES}
        if switch_id not in known: raise Problem(404, 'No such switch.')
        with self.lock:
            saved = {k:v for k,v in self._saved_switches().items() if k in known and isinstance(v, bool)}
            saved[switch_id] = on
            self._write_switches(saved)
        return self.switches()

    def link_target(self, target, current, links=None):
        # One unusable link elsewhere must not break every note's backlinks.
        try: return self.resolve(target, current, links)['path']
        except Problem: return None

    def backlinks(self, path):
        # Only the read and the one vault walk hold the lock; links are matched on that snapshot, so opening,
        # saving and searching notes never queue behind a large vault's backlinks (notes#99).
        with self.lock:
            self.read(path)
            notes = self.index()[1]
        links = self.links(notes)
        linked = []
        for n in notes:
            if n['path'] == path: continue
            if any(self.link_target(m.group(1),n['path'],links) == path for m in WIKI.finditer(n['content'])):
                linked.append({'path':n['path'],'title':n['title']})
        return {'notes':linked}

    def today(self):
        with self.lock:
            daily = self.path('Daily')
            if not daily.exists(): daily.mkdir()
            date = datetime.now(timezone(timedelta(hours=7))).date().isoformat()
            path = 'Daily/'+date+'.md'
            if not self.note_path(path).exists(): self.write(path,'',create=True)
            return self.read(path)

    # Saved words from the shell's text selection menu (wizard-ux#2186, contract wizard.saved-text/1,
    # wizard-ux docs/saved-text.md): the exact words, never reworded, appended to one note, Saved.md, each with a line
    # back to where they came from (the agent's name and a link to the chat).
    SAVED = 'Saved.md'
    def save_text(self, body):
        if not isinstance(body, dict): raise Problem(400, 'Send {"text": "...", "source": {...}}.')
        text, src = body.get('text'), body.get('source') or {}
        if not isinstance(text, str) or not text.strip() or len(text) > 20_000 or '\x00' in text: raise Problem(400, 'Send the words as text, at most 20,000 characters.')
        if not isinstance(src, dict): raise Problem(400, 'source must be an object.')
        one = lambda v, n: ' '.join(v.split())[:n] if isinstance(v, str) else ''
        agent, title, url = one(src.get('agent'), 80), one(src.get('title'), 200), one(src.get('url'), 2048)
        if url and (urlsplit(url).scheme not in {'http', 'https'} or not urlsplit(url).netloc): url = ''
        when = datetime.now(timezone(timedelta(hours=7))).strftime('%Y-%m-%d %H:%M')
        label = (title or 'the chat').replace('[', '(').replace(']', ')')
        # A plain Markdown link (Notes' own reader follows [label](https://…); the <url> form reads as a note name).
        url = url.replace(' ', '%20').replace('(', '%28').replace(')', '%29').replace('<', '%3C').replace('>', '%3E')
        where = ' · '.join(x for x in [agent, f'[{label}]({url})' if url else title, when] if x)
        quote = '\n'.join('> ' + line if line.strip() else '>' for line in text.replace('\r\n', '\n').replace('\r', '\n').split('\n'))
        entry = quote + '\n\n— ' + where + '\n'
        with self.lock:
            p = self.note_path(self.SAVED)
            if p.exists():
                cur = self.read(self.SAVED)
                sep = '' if not cur['content'] or cur['content'].endswith('\n\n') else '\n' if cur['content'].endswith('\n') else '\n\n'
                self.write(self.SAVED, sep + entry, cur['rev'], append=True)
            else: self.write(self.SAVED, '# Saved\n\nWords saved from your chats, exactly as they were.\n\n' + entry, create=True)
        return {'ok': True, 'path': self.SAVED, 'id': self.SAVED}

VAULT = None

def service(action, args):
    if not isinstance(args,dict): raise Problem(400,'Expected an object.')
    # Backlinks takes the lock itself, only for its one vault walk (notes#99).
    if action == 'backlinks': return VAULT.backlinks(args.get('path'))
    with VAULT.lock:
        if action == 'tree': return VAULT.tree()
        if action == 'read': return VAULT.read(args.get('path'))
        if action == 'search': return VAULT.search(args.get('q',''))
        if action == 'write': return VAULT.write(args.get('path'),args.get('content',''),args.get('rev'),args.get('create',False),args.get('append',False))
        if action == 'mkdir': return VAULT.mkdir(args.get('path'))
        if action == 'move': return VAULT.move(args.get('from'),args.get('to'))
        if action == 'delete': return VAULT.delete(args.get('path'))
        if action == 'restore': return VAULT.restore(args.get('trash_id'))
        if action == 'resolve': return VAULT.resolve(args.get('target',''),args.get('current',''))
        if action == 'today': return VAULT.today()
        raise Problem(404,'Unknown action.')

SCHEMAS = {
    'tree':({},[],'List nested folders and Markdown notes. For a `link` that opens a note, use notes_read or notes_search.'),
    'read':({'path':{'type':'string'}},['path'],'Read a note and its revision before writing. `link` opens it in Notes: when you mention a note to the owner, give it as a Markdown link, copied exactly.'),
    'search':({'q':{'type':'string'}},[],'Find titles first, then words in notes. Empty query returns recent notes. Each has a `link` that opens it in Notes.'),
    'write':({'path':{'type':'string'},'content':{'type':'string'},'rev':{'type':'string'},'create':{'type':'boolean'},'append':{'type':'boolean'}},['path','content'],'Create with create=true, or update/append with the revision from notes_read. Conflicts require rereading and reconciling. `link` opens the note in Notes: give it to the owner as a Markdown link, copied exactly.'),
    'move':({'from':{'type':'string'},'to':{'type':'string'}},['from','to'],'Move or rename a note/folder; never overwrite a collision. Wikilinks are not rewritten. A moved note comes with its new `link`; an earlier one no longer opens it.'),
    'mkdir':({'path':{'type':'string'}},['path'],'Create one folder inside an existing folder.'),
    'delete':({'path':{'type':'string'}},['path'],'Move to recoverable trash. Only when the owner explicitly asks.'),
}
TOOLS = [{'name':'notes_'+name,'description':desc,'inputSchema':{'type':'object','properties':props,'required':req,'additionalProperties':False}} for name,(props,req,desc) in SCHEMAS.items()]

def add_links(name, value):
    """An answer with a `link` on each of the owner's notes it names: it opens that note in Notes inside Wizard
    (wizard-os#2017, wizard-os spec/ITEM_LINKS.md; web/app.js openLinkedNote)."""
    def one(note):
        place = '#note=' + quote(note['path'], safe='/')
        return {**note, 'link': '/wizard-os-home/?open=wizard-notes&page=' + quote(place, safe='')}
    if name in ('notes_read','notes_write') or (name == 'notes_move' and value['path'].lower().endswith('.md')): return one(value)
    if name == 'notes_search': return {**value, 'notes':[one(n) for n in value['notes']]}
    return value

def rpc(body):
    if not isinstance(body,dict): raise Problem(400,'Expected a JSON-RPC object.')
    if 'id' not in body: return None
    method, params = body.get('method'), body.get('params') or {}
    if method == 'initialize': out = {'protocolVersion':'2025-06-18','capabilities':{'tools':{}},'serverInfo':{'name':'notes','version':VERSION}}
    elif method == 'ping': out = {}
    elif method == 'tools/list': out = {'tools':TOOLS}
    elif method == 'tools/call':
        try:
            name = params.get('name','')
            if name not in {t['name'] for t in TOOLS}: raise Problem(400,'Unknown tool.')
            value = service(name.removeprefix('notes_'),params.get('arguments') or {})
            value = add_links(name, value)
            out = {'content':[{'type':'text','text':json.dumps(value)}],'structuredContent':value,'isError':False}
        except Problem as e: out = {'content':[{'type':'text','text':e.message}],'isError':True}
    else: return {'jsonrpc':'2.0','id':body['id'],'error':{'code':-32601,'message':'Unknown method.'}}
    return {'jsonrpc':'2.0','id':body['id'],'result':out}

class Handler(BaseHTTPRequestHandler):
    def send(self, status, value=None, mime='application/json', cache='no-store', extra=None):
        # img-src allows https: so Read view can show outside images (notes#33). Notes never interprets raw HTML, so only that renderer creates <img> elements.
        raw = value if isinstance(value,bytes) else b'' if value is None else json.dumps(value).encode()
        self.send_response(status)
        for key,val in {'Content-Type':mime,'Content-Length':str(len(raw)),'Cache-Control':cache,**(extra or {}),'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https:; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'"}.items(): self.send_header(key,val)
        if status == 200 and self.opaque_asset(): self.send_header('Access-Control-Allow-Origin','*')
        self.end_headers()
        if self.command != 'HEAD': self.wfile.write(raw)

    # Vault photos may be kept by the browser (notes#53): with no-store, every note open, every Live Preview
    # redraw and every table scrolled back into view fetched each full-size photo again, so a note with many
    # pictures stayed blank for seconds. The browser may reuse a photo for a minute and then shows the kept copy
    # while it checks the ETag (a 304 without the photo when nothing changed). private: never in a shared cache.
    IMAGE_CACHE = 'private, max-age=60, stale-while-revalidate=86400'
    def send_image(self, file, mime):
        st = file.stat()
        tag = '"%s-%x-%x"' % (hashlib.sha256(str(file).encode()).hexdigest()[:12], st.st_mtime_ns, st.st_size)
        if tag in [t.strip() for t in self.headers.get('If-None-Match','').split(',')]:
            self.send_response(304)
            for key,val in {'ETag':tag,'Cache-Control':self.IMAGE_CACHE,'X-Content-Type-Options':'nosniff'}.items(): self.send_header(key,val)
            self.end_headers(); return
        return self.send(200, file.read_bytes(), mime, cache=self.IMAGE_CACHE, extra={'ETag':tag})

    # Under the shell's browser boundary (wizard-os#133) Notes runs in a sandboxed frame with an opaque origin, so the
    # browser asks for its module script (app.js and what it imports) with `Origin: null` and needs a CORS answer.
    # Only the app's own public files get that: GET/HEAD of a script, style, font or picture under web/, no cookies
    # (a module script from an opaque page carries none). The API still refuses `Origin: null`; the shell carries the
    # page's own API calls.
    ASSETS = {'.js','.css','.woff2','.svg','.png','.jpg'}
    def opaque_asset(self):
        if self.command not in {'GET','HEAD'} or self.headers.get('Origin') != 'null': return False
        path = unquote(urlsplit(self.path).path)
        return not path.startswith('/api/') and Path(path).suffix in self.ASSETS

    def trusted(self, write=False):
        if urlsplit(self.path).path == '/healthz': return
        host = self.headers.get('Host','').lower()
        if not host or (HOSTS and host not in HOSTS and host != INTERNAL_HOST): raise Problem(403,'Unknown host.')
        if not write and self.opaque_asset(): return
        origin = self.headers.get('Origin','')
        same_host = bool(origin and urlsplit(origin).scheme in {'http','https'} and urlsplit(origin).netloc.lower() == host)
        if (origin and origin not in ORIGINS and not same_host) or (write and not origin and self.headers.get('Sec-Fetch-Site') in {'cross-site','same-site'}):
            raise Problem(403,'Cross-origin writes refused.')

    def do_GET(self):
        try:
            self.trusted()
            url = urlsplit(self.path); path = unquote(url.path)
            args = {k:v[0] for k,v in parse_qs(url.query,keep_blank_values=True).items()}
            if path == '/healthz': return self.send(200,{'ok':True,'app':'notes','version':VERSION})
            actions = {'/api/tree':'tree','/api/note':'read','/api/search':'search','/api/backlinks':'backlinks','/api/resolve':'resolve'}
            if path in actions: return self.send(200,service(actions[path],args))
            if path == '/api/switches': return self.send(200,VAULT.switches())
            if path == '/api/saved-text': return self.send(200,{'schema':'wizard.saved-text/1','name':'Notes','target':Vault.SAVED})
            if path == '/api/vault': return self.send(200,vault_status())
            if path == '/api/image':
                return self.send_image(*VAULT.image_file(args.get('target',''),args.get('current','')))
            if path == '/openapi.json': return self.send(200,(ROOT/'openapi.json').read_bytes())
            name = 'index.html' if path == '/' else path.lstrip('/')
            base = ROOT/'web'; file = (base/name).resolve()
            if file.is_relative_to(base) and not any(p.startswith('.') for p in Path(name).parts) and file.suffix in {'.html','.css','.js','.svg','.jpg','.png','.woff2'} and file.is_file():
                return self.send(200,file.read_bytes(),mimetypes.guess_type(file)[0] or 'application/octet-stream')
            raise Problem(404,'Not found.')
        except Problem as e: self.send(e.status,{'error':e.message})
        except (ValueError,TypeError,AttributeError,UnicodeError): self.send(400,{'error':'Invalid request.'})
        except OSError: self.send(503,{'error':'Vault unavailable. Your local draft is retained; retry.'})

    def do_HEAD(self): self.do_GET()
    def do_PUT(self): self.do_POST()
    def do_POST(self):
        try:
            self.trusted(True)
            path = urlsplit(self.path).path
            if path == '/api/attachment' and self.command == 'POST':
                # A pasted or dropped image (notes#92, on for everyone): the raw bytes, the file's name and the open note in the query.
                # An image/* type is never a plain form post, so another site can't send one without a CORS preflight.
                if not self.headers.get('Content-Type','').startswith('image/'): raise Problem(415,'Send the image with its image/* type.')
                size = int(self.headers.get('Content-Length','0'))
                if size > IMAGE_LIMIT: raise Problem(413,'That image is over 25 MB, too large to add.')
                if size <= 0: raise Problem(400,'Send the image bytes.')
                args = {k:v[0] for k,v in parse_qs(urlsplit(self.path).query,keep_blank_values=True).items()}
                return self.send(201,VAULT.attach(self.rfile.read(size),args.get('name',''),args.get('current','')))
            if self.headers.get('Content-Type','').split(';')[0] != 'application/json': raise Problem(415,'Use application/json.')
            size = int(self.headers.get('Content-Length','0'))
            if not 0 < size <= 2_100_000: raise Problem(413,'Request too large.')
            body = json.loads(self.rfile.read(size))
            if path in {'/mcp','/gateway/mcp'} and self.command == 'POST':
                # WAM's app bridge has no per-app bearer-header support. Its declared
                # endpoint is box-only behind owner ingress + agent-scoped gateway ACLs.
                # Browsers cannot use it. Direct integrations use /mcp + app credential.
                internal = path == '/gateway/mcp' and not self.headers.get('Origin') and not self.headers.get('Sec-Fetch-Site')
                if MCP_TOKEN and not internal and not secrets.compare_digest(self.headers.get('Authorization',''), 'Bearer '+MCP_TOKEN):
                    raise Problem(401,'MCP authorization required.')
                out = rpc(body); return self.send(202 if out is None else 200,out)
            if path == '/api/switches' and self.command == 'POST':
                # Owner page or the App Manager on the owner's behalf: the box Origin plus X-Wizard-Switch: 1.
                if self.headers.get('X-Wizard-Switch') != '1' or not self.headers.get('Origin'): raise Problem(403,'Only this Wizard\u2019s owner can switch Notes.')
                if not isinstance(body,dict): raise Problem(400,'Send {"id": "...", "on": true|false}.')
                return self.send(200,VAULT.set_switch(body.get('id'),body.get('on')))
            if path == '/api/saved-text' and self.command == 'POST':
                # The owner's shell only: the box Origin (checked above) plus X-Wizard-Save: 1.
                if self.headers.get('X-Wizard-Save') != '1' or not self.headers.get('Origin'): raise Problem(403,'Only this Wizard\u2019s owner can save words to Notes.')
                return self.send(200,VAULT.save_text(body))
            if path == '/api/note':
                args = dict(body)
                args['create'] = self.command == 'POST'
                return self.send(201 if args['create'] else 200,service('write',args))
            actions = {'/api/folder':'mkdir','/api/move':'move','/api/delete':'delete','/api/restore':'restore','/api/today':'today'}
            if path in actions and self.command == 'POST': return self.send(200,service(actions[path],body))
            raise Problem(404,'Not found.')
        except Problem as e: self.send(e.status,{'error':e.message})
        except (ValueError,TypeError,AttributeError): self.send(400,{'error':'Invalid JSON request.'})
        except OSError: self.send(507,{'error':'Unable to write the vault. Your local draft is retained; retry.'})
    def log_message(self, fmt, *args): pass

if __name__ == '__main__':
    data = Path(os.environ.get('DATA_DIR',str(ROOT/'.data')))
    vault_dir = os.environ.get('NOTES_VAULT_DIR','').strip()
    if vault_dir and not os.path.isabs(vault_dir): raise SystemExit('NOTES_VAULT_DIR must be an absolute path.')
    VAULT = Vault(data, vault_dir or None)
    credential = data/'agent.token'
    if not credential.exists():
        with open(credential,'x',opener=lambda path,flags: os.open(path,flags,0o600)) as f:
            f.write(secrets.token_urlsafe(32)+'\n')
    MCP_TOKEN = credential.read_text().strip()
    if not MCP_TOKEN: raise SystemExit('Empty MCP credential; restore app-data credential before starting.')
    ThreadingHTTPServer((os.environ.get('HOST','0.0.0.0'),PORT),Handler).serve_forever()
