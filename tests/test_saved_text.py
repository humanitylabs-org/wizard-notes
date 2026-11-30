"""Words saved from the shell's text selection menu (wizard-ux#2186, contract wizard.saved-text/1).

The shell asks GET /api/saved-text to know Notes takes saved words, and POSTs the exact selected words with a link back
to the chat and the agent's name. Notes appends them, unchanged, to Saved.md. Only the owner's shell may write: the box
Origin plus X-Wizard-Save: 1, like the switches.
"""
import importlib.util
import json
import os
from pathlib import Path
import tempfile
import threading
import unittest
from urllib.error import HTTPError
from urllib.request import Request, urlopen

spec = importlib.util.spec_from_file_location('notes_saved_text', Path(__file__).resolve().parents[1] / 'app/server.py')
assert spec is not None and spec.loader is not None
s = importlib.util.module_from_spec(spec)
spec.loader.exec_module(s)


class SavedTextTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory(dir=os.environ.get('TMPDIR'))
        cls.old = s.VAULT
        s.VAULT = s.Vault(cls.temp.name)
        cls.server = s.ThreadingHTTPServer(('127.0.0.1', 0), s.Handler)
        cls.port = cls.server.server_port
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True); cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown(); cls.server.server_close(); cls.thread.join(); s.VAULT = cls.old; cls.temp.cleanup()

    def call(self, path, method='GET', body=None, headers=None):
        h = {'Origin': 'http://127.0.0.1:%d' % self.port, **(headers or {})}
        data = None
        if body is not None: data = json.dumps(body).encode(); h['Content-Type'] = 'application/json'
        req = Request('http://127.0.0.1:%d%s' % (self.port, path), data=data, method=method, headers=h)
        try:
            with urlopen(req) as r: return r.status, json.loads(r.read() or b'null')
        except HTTPError as e:
            with e: return e.code, json.loads(e.read() or b'null')

    def test_says_it_takes_saved_words(self):
        code, j = self.call('/api/saved-text')
        self.assertEqual((code, j['schema'], j['name']), (200, 'wizard.saved-text/1', 'Notes'))

    def test_saves_the_exact_words_with_a_link_back(self):
        words = 'The venue holds the 14th\n\n1. until *Friday* noon'
        src = {'app': 'chats', 'url': 'https://box.example/wizard-os-home/?session=s-1', 'title': 'Launch [venue]', 'agent': 'Archimedes', 'thread': 's-1'}
        code, j = self.call('/api/saved-text', 'POST', {'text': words, 'source': src}, {'X-Wizard-Save': '1'})
        self.assertEqual((code, j['ok'], j['path']), (200, True, 'Saved.md'))
        self.call('/api/saved-text', 'POST', {'text': 'Second', 'source': {'agent': 'Box'}}, {'X-Wizard-Save': '1'})
        note = s.VAULT.read('Saved.md')['content']
        self.assertIn('> The venue holds the 14th\n>\n> 1. until *Friday* noon\n', note, 'the words unchanged, as a quote')
        self.assertIn('— Archimedes · [Launch (venue)](https://box.example/wizard-os-home/?session=s-1) · ', note)
        self.assertIn('> Second\n\n— Box · ', note)
        self.assertLess(note.index('The venue'), note.index('Second'), 'appended in order')

    def test_only_the_owners_shell_may_save(self):
        before = s.VAULT.read('Saved.md')['content'] if (Path(self.temp.name) / 'vault/Saved.md').exists() else ''
        code, _ = self.call('/api/saved-text', 'POST', {'text': 'x'})
        self.assertEqual(code, 403, 'no X-Wizard-Save')
        code, _ = self.call('/api/saved-text', 'POST', {'text': 'x'}, {'X-Wizard-Save': '1', 'Origin': 'https://evil.example'})
        self.assertEqual(code, 403, 'another site')
        for bad in [{'text': ''}, {'text': 5}, {'text': 'x', 'source': 'nope'}, {'text': 'x' * 20001}]:
            code, _ = self.call('/api/saved-text', 'POST', bad, {'X-Wizard-Save': '1'})
            self.assertEqual(code, 400, bad)
        after = s.VAULT.read('Saved.md')['content'] if (Path(self.temp.name) / 'vault/Saved.md').exists() else ''
        self.assertEqual(before, after)

    def test_the_link_is_one_notes_reader_follows(self):
        # Notes' Read view turns [label](https://…) into a link (web/app.js inline()); a space or bracket in the address
        # is escaped so the link never breaks.
        self.call('/api/saved-text', 'POST', {'text': 'Linked', 'source': {'url': 'https://box.example/x?session=a b(1)', 'title': 'T'}}, {'X-Wizard-Save': '1'})
        note = s.VAULT.read('Saved.md')['content']
        self.assertRegex(note, r'— \[T\]\(https://box\.example/x\?session=a%20b%281%29\) · ')

    def test_a_link_that_is_not_web_is_dropped(self):
        self.call('/api/saved-text', 'POST', {'text': 'Odd', 'source': {'url': 'javascript:alert(1)', 'title': 'T'}}, {'X-Wizard-Save': '1'})
        note = s.VAULT.read('Saved.md')['content']
        self.assertIn('> Odd\n\n— T · ', note)
        self.assertNotIn('javascript:', note)


if __name__ == '__main__':
    unittest.main()
