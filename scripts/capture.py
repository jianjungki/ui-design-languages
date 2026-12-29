#!/usr/bin/env python3
"""Capture repository documentation screenshots with an installed Playwright Chromium.

Open the page once manually, switch through the six language tabs, and capture:
    python scripts/capture.py --port 4173
The helper starts no arbitrary browsers and needs no extra packages beyond Playwright.
"""

import argparse
import sys
import urllib.request


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=4173)
    parser.add_argument("--wide", action="store_true", help="Also capture 1600px overview/language screenshots")
    args = parser.parse_args()
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("Playwright is not installed. Install it with: python -m pip install playwright", file=sys.stderr)
        return 2
    url = f"http://127.0.0.1:{args.port}/site/"
    try:
        with urllib.request.urlopen(url, timeout=4):
            pass
    except OSError:
        print(f"The field guide is not running at {url}. Start 'python scripts/serve.py --no-open' first.", file=sys.stderr)
        return 2
    output = __import__("pathlib").Path(__file__).resolve().parent.parent / "docs" / "previews"
    output.mkdir(parents=True, exist_ok=True)
    languages = ["apple-hig", "material-3", "fluent-2", "carbon", "atlassian", "ant-design"]
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
        page.goto(url, wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        page.screenshot(path=str(output / "overview.png"), full_page=True)
        for number, language in enumerate(languages, start=1):
            page.locator(f"#tab-{language}").click()
            page.locator("#field-guide").scroll_into_view_if_needed()
            stage = page.locator(".guide-stage")
            stage.screenshot(path=str(output / f"{number:02d}-{language}.png"))
        if args.wide:
            page.set_viewport_size({"width": 1600, "height": 1040})
            page.locator("#top").scroll_into_view_if_needed()
            page.screenshot(path=str(output / "desktop-hero.png"))
        page.set_viewport_size({"width": 390, "height": 844})
        page.locator("#top").scroll_into_view_if_needed()
        page.screenshot(path=str(output / "mobile-hero.png"))
        for number, language in enumerate(["apple-hig", "material-3", "ant-design"], start=1):
            page.locator("#field-guide").scroll_into_view_if_needed()
            page.locator(f"#tab-{language}").click()
            page.locator(".guide-stage").screenshot(path=str(output / f"mobile-{number:02d}-{language}.png"))
        browser.close()
    print(f"Saved previews to {output}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
