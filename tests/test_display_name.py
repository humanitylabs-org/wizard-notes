"""The owner sees the app as "Notes"; ids, paths and tool names stay wizard-notes (issue 86)."""
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class DisplayName(unittest.TestCase):
    def test_page_title_and_vault_label_read_notes(self):
        html = (ROOT / 'web' / 'index.html').read_text()
        self.assertIn('<title>Notes</title>', html)
        self.assertIn('<strong>Notes</strong>', html)
        self.assertNotIn('Wizard Notes', html)
        self.assertIn('data-app="wizard-notes"', html)

    @unittest.skipUnless((ROOT / 'wizard.md').exists(), 'package files are not in the image')
    def test_manifest_and_store_name_read_notes_with_the_same_id(self):
        manifest = (ROOT / 'wizard.md').read_text()
        self.assertRegex(manifest, re.compile(r'^name: Notes$', re.M))
        self.assertRegex(manifest, re.compile(r'^id: wizard-notes$', re.M))
        config = json.loads((ROOT / 'runtipi' / 'config.json').read_text())
        self.assertEqual((config['name'], config['id']), ('Notes', 'wizard-notes'))
        self.assertNotIn('Wizard Notes', (ROOT / 'skill' / 'SKILL.md').read_text())
        self.assertIn('name: wizard-notes', (ROOT / 'skill' / 'SKILL.md').read_text())


if __name__ == '__main__':
    unittest.main()
