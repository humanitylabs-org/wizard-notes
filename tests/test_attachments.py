"""Paste or drop images into a note (notes#92): Vault.attach, the attachments folder and POST /api/attachment behind
the paste-images switch. Synthetic vaults only."""
import importlib.util
import json
import os
from pathlib import Path
import tempfile
import threading
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen

spec = importlib.util.spec_from_file_location('notes_attach', Path(__file__).resolve().parents[1] / 'app/server.py')
s = importlib.util.module_from_spec(spec)
spec.loader.exec_module(s)
PNG = b'\x89PNG\r\n\x1a\n' + b'0' * 32
JPG = b'\xff\xd8\xff\xe0' + b'1' * 32
WEBP = b'RIFF\x00\x00\x00\x00WEBPVP8 ' + b'2' * 16

class AttachTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(dir=os.environ.get('TMPDIR'))
        self.addCleanup(self.temp.cleanup)
        self.v = s.Vault(self.temp.name)
        self.root = self.v.root
        (self.root / 'Trips').mkdir()
        (self.root / 'Trips/Japan.md').write_text('x')

    def test_pasted_screenshot_goes_to_attachments_and_embeds_by_name(self):
        out = self.v.attach(PNG, 'Pasted image 20261215122930.png', 'Trips/Japan.md')
        self.assertEqual(out, {'path':'Attachments/Pasted image 20261215122930.png', 'name':'Pasted image 20261215122930.png',
                               'embed':'![[Pasted image 20261215122930.png]]', 'type':'image/png'})
        self.assertEqual((self.root / out['path']).read_bytes(), PNG)
        # The bare embed finds it from any note, at once (the name index is reset).
        self.assertEqual(self.v.image(out['name'], 'Trips/Japan.md'), (PNG, 'image/png'))

    def test_never_overwrites_and_names_are_unique_in_the_whole_vault(self):
        (self.root / 'Trips/shot.png').write_bytes(b'other')
        a = self.v.attach(PNG, 'shot.png', 'Trips/Japan.md')
        b = self.v.attach(PNG, 'SHOT.png', 'Trips/Japan.md')
        self.assertEqual([a['name'], b['name']], ['shot 1.png', 'SHOT 2.png'])
        self.assertEqual((self.root / 'Trips/shot.png').read_bytes(), b'other')
        self.assertEqual(self.v.image('shot 1.png', 'Trips/Japan.md')[0], PNG)

    def test_checks_the_bytes_and_fixes_the_extension(self):
        self.assertEqual(self.v.attach(JPG, 'photo.jpeg')['name'], 'photo.jpeg')
        self.assertEqual(self.v.attach(JPG, 'photo.png')['name'], 'photo.jpg', 'extension follows the real type')
        self.assertEqual(self.v.attach(WEBP, 'w')['name'], 'w.webp')
        for bad in [b'<svg xmlns="http://www.w3.org/2000/svg"/>', b'hello', b'']:
            with self.assertRaises(s.Problem) as e: self.v.attach(bad, 'x.png')
            self.assertIn(e.exception.status, {400, 415})
        with self.assertRaises(s.Problem) as e: self.v.attach(PNG + b'0' * s.IMAGE_LIMIT, 'big.png')
        self.assertEqual(e.exception.status, 413)

    def test_unsafe_names_stay_inside_the_folder(self):
        out = self.v.attach(PNG, '../../etc/[x]#|^:.png', 'Trips/Japan.md')
        self.assertTrue(out['path'].startswith('Attachments/'), out)
        self.assertNotRegex(out['name'], r'[\[\]#|^:/\\]')
        self.assertTrue(self.v.attach(PNG, '.hidden.png')['name'].startswith('hidden'))
        self.assertRegex(self.v.attach(PNG, '')['name'], r'^Pasted image \d{14}\.png$')
        with self.assertRaises(s.Problem): self.v.attach(PNG, 'a.png', '../outside.md')

    def test_obsidian_attachment_folder_setting(self):
        (self.root / '.obsidian').mkdir()
        cfg = self.root / '.obsidian/app.json'
        for setting, want in [('./', 'Trips/a.png'), ('./assets', 'Trips/assets/b.png'), ('/', 'c.png'), ('Media/Shots', 'Media/Shots/d.png'), ('../escape', 'Attachments/e.png')]:
            cfg.write_text(json.dumps({'attachmentFolderPath': setting}))
            name = want.rsplit('/', 1)[-1]
            self.assertEqual(self.v.attach(PNG, name, 'Trips/Japan.md')['path'], want, setting)
        cfg.write_text('not json')
        self.assertEqual(self.v.attach(PNG, 'f.png', 'Trips/Japan.md')['path'], 'Attachments/f.png')

class AttachHttpTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory(dir=os.environ.get('TMPDIR'))
        cls.old = s.VAULT
        s.VAULT = s.Vault(cls.temp.name)
        (s.VAULT.root / 'Note.md').write_text('x')
        cls.server = s.ThreadingHTTPServer(('127.0.0.1', 0), s.Handler)
        cls.port = cls.server.server_address[1]
        cls.thread = threading.Thread(target=cls.server.serve_forever); cls.thread.start()
    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown(); cls.server.server_close(); cls.thread.join(); s.VAULT = cls.old; cls.temp.cleanup()
    def post(self, body, mime='image/png', origin=True, query='?name=shot.png&current=Note.md'):
        h = {'Content-Type': mime}
        if origin: h['Origin'] = 'http://127.0.0.1:%d' % self.port
        try:
            with urlopen(Request('http://127.0.0.1:%d/api/attachment%s' % (self.port, query), data=body, headers=h, method='POST')) as r: return r.status, json.loads(r.read())
        except HTTPError as e:
            with e: return e.code, json.loads(e.read())

    def test_off_by_default_then_saves_when_on(self):
        self.assertFalse(next(x for x in s.VAULT.switches()['switches'] if x['id'] == 'paste-images')['on'])
        self.assertEqual(self.post(PNG)[0], 404, 'switch off: no endpoint')
        self.assertFalse((s.VAULT.root / 'Attachments').exists())
        s.VAULT.set_switch('paste-images', True)
        try:
            status, out = self.post(PNG)
            self.assertEqual((status, out['embed']), (201, '![[shot.png]]'))
            self.assertEqual((s.VAULT.root / 'Attachments/shot.png').read_bytes(), PNG)
            self.assertEqual(self.post(b'<svg/>', 'image/svg+xml')[0], 415)
            self.assertEqual(self.post(PNG, 'text/plain')[0], 415, 'a plain form post is refused')
            self.assertEqual(self.post(PNG, origin=False)[0], 201)
        finally: s.VAULT.set_switch('paste-images', False)

    def test_switch_is_linked_to_its_issue(self):
        sw = next(x for x in s.SWITCHES if x['id'] == 'paste-images')
        self.assertEqual((sw['default'], sw['issues']), (False, ['humanitylabs-org/wizard-notes#92']))

if __name__ == '__main__': unittest.main()
