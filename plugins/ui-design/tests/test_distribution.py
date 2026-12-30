import hashlib
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class DistributionTests(unittest.TestCase):
    def test_registered_inventory_and_routing(self):
        def data(name):
            return json.loads((ROOT / name).read_text(encoding="utf-8"))
        names = data("skills.lock.json")["sources"][0]["skills"]
        self.assertEqual(len(set(names)), 12)
        self.assertIn("ui-design-system", names)
        self.assertEqual(data(".claude-plugin/plugin.json")["skills"], ["./skills/" + n for n in names])
        self.assertIn("ui-design-system", (ROOT / "skills/ui-design-use/SKILL.md").read_text(encoding="utf-8"))
        for file in [".claude-plugin/plugin.json", ".codex-plugin/plugin.json", ".zcode-plugin/plugin.json",
                     "kimi.plugin.json", "package.json", "dsh/package.json"]:
            self.assertEqual(data(file)["version"], data("plugin.json")["version"], file)

    def test_preview_resources(self):
        preview = ROOT / "skills/ui-design-preview/assets/device-preview"
        for line in (preview / "SHA256SUMS").read_text(encoding="utf-8").splitlines():
            digest, name = line.split("  ", 1)
            self.assertEqual(hashlib.sha256((preview / name).read_bytes()).hexdigest(), digest, name)
        self.assertTrue((preview / "frontend/verify_antd.py").is_file())
