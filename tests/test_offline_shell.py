"""notes#117: the offline worker (web/sw.js) is current with the files Notes serves, and wizard.md declares it."""
import importlib.util
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT/'scripts'/'offline_shell.py'


@unittest.skipUnless(SCRIPT.is_file() and (ROOT/'wizard.md').is_file(), 'source checkout only (not in the release image)')
class OfflineShell(unittest.TestCase):
    def test_worker_is_current(self):
        spec = importlib.util.spec_from_file_location('offline_shell', SCRIPT)
        mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
        self.assertEqual(mod.problems(), [])

    def test_wizard_md_declares_offline_pin(self):
        self.assertIn('\nhome_screen:\n  offline: true\n', (ROOT/'wizard.md').read_text())


if __name__ == '__main__':
    unittest.main()
