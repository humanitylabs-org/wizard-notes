"""Backlinks on a large vault (notes#99): one vault walk per request, and no lock held while links are matched."""
import importlib.util
import os
import random
import tempfile
import threading
import time
import unittest
from pathlib import Path
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('notes_large_vault', Path(__file__).resolve().parents[1] / 'app/server.py')
s = importlib.util.module_from_spec(spec); spec.loader.exec_module(s)


class LargeVaultBacklinks(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(prefix='notes-large-', dir=os.environ.get('TMPDIR'))
        self.v = s.Vault(self.temp.name)
        s.VAULT = self.v

    def tearDown(self):
        self.temp.cleanup()

    def build(self, notes=184, folders=154, files=3000, links=12):
        # Shaped like the vault in notes#99: ~3,300 files, 184 notes, 154 folders, ~2,200 wikilinks.
        rnd, root = random.Random(99), self.v.root
        dirs = [f'F{i // 11}/S{i % 11}' for i in range(folders)]
        for d in dirs: (root / d).mkdir(parents=True, exist_ok=True)
        placed = [(rnd.choice(dirs), f'Note {i}') for i in range(notes)]
        expected = {}
        for d, title in placed:
            body = [f'# {title}']
            for k in range(links):
                if k % 10 == 9: body.append(f'[[Missing {k}]] [[../Outside]] [[a:b]]')
                else:
                    to = rnd.choice(placed)
                    body.append(f'See [[{to[1]}|alias]] and more.')
                    if to[1] != title: expected.setdefault(f'{to[0]}/{to[1]}.md', set()).add(f'{d}/{title}.md')
            (root / d / f'{title}.md').write_text('\n'.join(body), encoding='utf-8')
        for i in range(files): (root / rnd.choice(dirs) / f'image {i}.png').write_bytes(b'x')
        return expected

    def test_backlinks_finish_fast_and_match_on_a_large_vault(self):
        expected = self.build()
        self.assertGreater(sum(1 for _ in self.v.root.rglob('*')), 3000)
        self.v.tree()  # the first walk reads every note once, as when Notes opens
        # Under 2 s on a normal machine; the release image runs this under arm64 emulation, so allow ten vault walks
        # there (the old code did one walk per link, about 2,000 here).
        start = time.monotonic(); self.v.index(); limit = max(2, 10 * (time.monotonic() - start))
        walks = 0
        index = self.v.index
        def counted():
            nonlocal walks; walks += 1
            return index()
        target = max(expected, key=lambda p: len(expected[p]))
        with patch.object(self.v, 'index', counted):
            start = time.monotonic()
            found = s.service('backlinks', {'path': target})['notes']
            took = time.monotonic() - start
        self.assertLess(took, limit, f'backlinks took {took:.2f} s (limit {limit:.2f} s)')
        self.assertEqual(walks, 1)
        self.assertEqual({n['path'] for n in found}, expected[target])
        for path in list(expected)[:20]:
            self.assertEqual({n['path'] for n in self.v.backlinks(path)['notes']}, expected[path])

    def test_lookup_resolves_like_a_single_link(self):
        # Every link in a mixed vault resolves the same with and without the shared lookup.
        self.v.mkdir('Work'); self.v.mkdir('Work/Sub'); self.v.mkdir('Other')
        for path in ['Target.md', 'Work/Target.md', 'Other/Target.md', 'Work/Sub/Deep.md', 'Other/Deep.md', 'Other/Only.md', 'Work/Case.md']:
            self.v.write(path, 'x', create=True)
        links = self.v.links(self.v.index()[1])
        targets = ['Target', 'target', 'Deep', 'deep.md', 'Only', 'Work/Target', 'work/target#H', 'Other/Deep|a', 'Target\\|alias',
                   '../Target', './Target', '../Only', './Missing', 'Missing', 'case', '../Outside', 'a:b', '.hidden']
        for current in ['Source.md', 'Work/Source.md', 'Work/Sub/Source.md', 'Other/Source.md']:
            for target in targets:
                with self.subTest(current=current, target=target):
                    self.assertEqual(self.v.link_target(target, current, links), self.v.link_target(target, current))

    def test_reads_answer_while_backlinks_run(self):
        self.v.write('Target.md', 'target', create=True)
        for i in range(20): self.v.write(f'Source {i}.md', '[[Target]]', create=True)
        self.v.write('WHITEBOARD.md', 'board', create=True)
        slow, link_target = threading.Event(), self.v.link_target
        def slow_link(*args):
            slow.set(); time.sleep(0.2)
            return link_target(*args)
        out = {}
        with patch.object(self.v, 'link_target', slow_link):
            worker = threading.Thread(target=lambda: out.setdefault('b', s.service('backlinks', {'path': 'Target.md'})))
            worker.start()
            self.assertTrue(slow.wait(5))
            start = time.monotonic()
            self.assertEqual(s.service('read', {'path': 'WHITEBOARD.md'})['content'], 'board')
            self.assertIn('Welcome.md', {n['path'] for n in s.service('search', {'q': ''})['notes']})
            self.assertLess(time.monotonic() - start, 2)
            self.assertTrue(worker.is_alive())
            worker.join(10)
        self.assertEqual(len(out['b']['notes']), 20)


if __name__ == '__main__':
    unittest.main()
