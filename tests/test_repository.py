import json
import re
import subprocess
import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from validate import LANGS, validate
from check_contrast import contrast_ratio, parse_color


class CatalogAndSkillTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = json.loads(subprocess.check_output(
            ["node", "-e", "process.stdout.write(JSON.stringify(require('./site/js/data.js').languages))"],
            cwd=ROOT, text=True, encoding="utf-8"
        ))

    def test_catalog_has_all_six_distinct_languages(self):
        self.assertEqual([item["id"] for item in self.catalog], LANGS)
        self.assertEqual(len({item["name"] for item in self.catalog}), 6)
        self.assertEqual(len({item["title"] for item in self.catalog}), 6)
        self.assertTrue(all(len(item["traits"]) == 4 for item in self.catalog))

    def test_each_guide_and_token_file_has_a_scope_and_original_adaptation_note(self):
        for language in LANGS:
            guide = (ROOT / "references/languages" / f"{language}.md").read_text(encoding="utf-8")
            tokens = (ROOT / "assets/tokens" / f"{language}.css").read_text(encoding="utf-8")
            self.assertIn("Anti-pattern", guide)
            self.assertIn("Acceptance checks", guide)
            self.assertIn("original", guide.lower())
            self.assertIn("Original", tokens.splitlines()[0])
            self.assertIn('[data-theme="dark"]', tokens)
            self.assertNotIn("gradient(", guide.split("## Anti-pattern")[0].split("## Controls")[-1])

    def test_carbon_geometry_is_square_and_apple_has_glass_fallback(self):
        self.assertIn("--carbon-radius: 0px;", (ROOT / "assets/tokens/carbon.css").read_text(encoding="utf-8"))
        demos = (ROOT / "site/css/demos.css").read_text(encoding="utf-8")
        self.assertIn("@supports not ((backdrop-filter: blur(1px))", demos)
        self.assertIn("border-radius: 0 !important", demos)

    def test_html_has_one_h1_and_named_interactive_controls(self):
        html = (ROOT / "site/index.html").read_text(encoding="utf-8")
        self.assertEqual(html.count("<h1"), 1)
        self.assertNotIn("<div onclick", html)
        self.assertIn('aria-live="polite"', html)
        self.assertGreaterEqual(html.count("aria-label"), 25)

    def test_mobile_board_is_a_focusable_scroll_region_and_phone_kpis_are_two_by_two(self):
        html = (ROOT / "site/index.html").read_text(encoding="utf-8")
        self.assertIn('class="atlas-board" role="region"', html)
        self.assertIn('tabindex="0"', html)
        css = (ROOT / "site/css/responsive.css").read_text(encoding="utf-8")
        self.assertIn(".ant-stats { grid-template-columns: 1fr 1fr;", css)

    def test_readme_local_links_and_assets_exist(self):
        for relative in ("README.md", "THIRD_PARTY_NOTICES.md"):
            content = (ROOT / relative).read_text(encoding="utf-8")
            for target in re.findall(r"\]\(([^)]+)\)", content):
                if target.startswith(("http", "#")):
                    continue
                self.assertTrue((ROOT / target).exists(), f"Missing local link in {relative}: {target}")
        self.assertIn('href="https://github.com/jianjungki/ui-design-languages"', (ROOT / "site/index.html").read_text(encoding="utf-8"))

    def test_docs_validation_passes(self):
        errors, _ = validate(ROOT)
        self.assertEqual(errors, [])


class ContrastTests(unittest.TestCase):
    def test_wcag_endpoints(self):
        self.assertEqual(contrast_ratio(parse_color("#000"), parse_color("#fff")), 21)
        self.assertAlmostEqual(contrast_ratio(parse_color("#777"), parse_color("#fff")), 4.478, places=2)

    def test_helper_reports_pass_and_fail(self):
        passed = subprocess.run([sys.executable, str(ROOT / "scripts/check_contrast.py"), "#161616", "#ffffff"], capture_output=True, text=True)
        failed = subprocess.run([sys.executable, str(ROOT / "scripts/check_contrast.py"), "#aaaaaa", "#ffffff"], capture_output=True, text=True)
        self.assertEqual(passed.returncode, 0)
        self.assertEqual(failed.returncode, 1)

    def test_core_token_pairs_meet_normal_text_contrast(self):
        pairs = [
            ("apple-hig", "apple-ink", "apple-canvas"),
            ("apple-hig", "apple-muted", "apple-canvas"),
            ("apple-hig", "apple-accent-on", "apple-accent"),
            ("material-3", "m3-on-surface", "m3-surface"),
            ("material-3", "m3-muted", "m3-surface"),
            ("material-3", "m3-on-primary", "m3-primary"),
            ("material-3", "m3-on-primary-container", "m3-primary-container"),
            ("material-3", "m3-on-secondary-container", "m3-secondary-container"),
            ("material-3", "m3-on-tertiary-container", "m3-tertiary-container"),
            ("fluent-2", "fluent-ink", "fluent-surface"),
            ("fluent-2", "fluent-muted", "fluent-surface"),
            ("fluent-2", "fluent-on-accent", "fluent-accent"),
            ("fluent-2", "fluent-accent", "fluent-accent-soft"),
            ("carbon", "carbon-ink", "carbon-surface"),
            ("carbon", "carbon-muted", "carbon-surface"),
            ("carbon", "carbon-on-action", "carbon-action"),
            ("carbon", "carbon-ok-ink", "carbon-ok-bg"),
            ("carbon", "carbon-bad-ink", "carbon-bad-bg"),
            ("atlassian", "atlas-ink", "atlas-surface"),
            ("atlassian", "atlas-muted", "atlas-surface"),
            ("atlassian", "atlas-on-accent", "atlas-accent"),
            ("atlassian", "atlas-progress-ink", "atlas-progress-bg"),
            ("ant-design", "ant-ink", "ant-surface"),
            ("ant-design", "ant-muted", "ant-surface"),
            ("ant-design", "ant-on-primary", "ant-primary"),
            ("ant-design", "ant-success-ink", "ant-success-bg"),
            ("ant-design", "ant-danger-ink", "ant-danger-bg"),
        ]
        for language, foreground, background in pairs:
            for prefix in ("", '[data-theme="dark"]'):
                css = (ROOT / "assets/tokens" / f"{language}.css").read_text(encoding="utf-8")
                if prefix:
                    css = css.split('[data-theme="dark"]', 1)[1]
                colors = dict(re.findall(r"--([\w-]+):\s*(#[0-9a-fA-F]{6})", css))
                fg, bg = colors.get(foreground), colors.get(background)
                if fg is None or bg is None:
                    self.fail(f"Missing token for {language}/{prefix or 'light'}: {foreground} or {background}")
                with self.subTest(language=language, theme=prefix or "light", pair=(foreground, background)):
                    self.assertGreaterEqual(contrast_ratio(parse_color(fg), parse_color(bg)), 4.5)

    def test_action_hover_pair_contrast(self):
        for language, fg, bg in [
            ("carbon", "carbon-on-action", "carbon-action-hover"),
            ("fluent-2", "fluent-on-accent", "fluent-accent-hover"),
            ("atlassian", "atlas-on-accent", "atlas-accent-hover"),
            ("ant-design", "ant-on-primary", "ant-primary-hover"),
        ]:
            css = (ROOT / "assets/tokens" / f"{language}.css").read_text(encoding="utf-8")
            for theme in ("light", "dark"):
                section = css if theme == "light" else css.split('[data-theme="dark"]', 1)[1]
                colors = dict(re.findall(r"--([\w-]+):\s*(#[0-9a-fA-F]{6})", section))
                with self.subTest(language=language, theme=theme):
                    self.assertGreaterEqual(contrast_ratio(parse_color(colors[fg]), parse_color(colors[bg])), 4.5)


if __name__ == "__main__":
    unittest.main()
