#!/usr/bin/env python3
"""Validate the self-contained skill catalog, assets, and documentation."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path
from urllib.parse import urlparse


LANGS = ["apple-hig", "material-3", "fluent-2", "carbon", "atlassian", "ant-design"]
SKILL_KEYS = {"name", "description", "metadata"}
REQUIRED_SKILL_SECTIONS = ["## Set the direction", "## Build the interface", "## Quality gate"]


def read(path):
    return path.read_text(encoding="utf-8")


def frontmatter(path):
    text = read(path)
    if not text.startswith("---\n"):
        return None, text
    end = text.find("\n---\n", 4)
    if end < 0:
        return None, text
    raw = text[4:end]
    data = {}
    last_key = None
    for line in raw.splitlines():
        if line and not line[0].isspace() and ":" in line:
            last_key, value = line.split(":", 1)
            data[last_key] = value.strip().strip('"').strip("'")
        elif line.startswith("  ") and last_key:
            if ":" in line:
                subkey, subvalue = line.split(":", 1)
                data[f"{last_key}.{subkey.strip()}"] = subvalue.strip().strip('"').strip("'")
    return data, text[end + 5:]


def validate(root):
    errors = []
    warnings = []
    root = root.resolve()
    meta, body = frontmatter(root / "SKILL.md")
    if meta is None:
        return ["SKILL.md lacks YAML frontmatter"], warnings
    if {key for key in meta if not key.startswith("metadata.")} - SKILL_KEYS:
        errors.append("SKILL.md frontmatter has unsupported fields")
    if meta.get("name") != root.name:
        errors.append("Skill name must equal its directory name")
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", meta.get("name", "")) or len(meta.get("name", "")) > 64:
        errors.append("Skill name must be lowercase hyphen-case under 64 characters")
    description = meta.get("description", "")
    if not 40 <= len(description) <= 520:
        errors.append("Skill description should be precise and 40–520 characters")
    if "TODO" in description or "TODO" in body or len(body.strip()) < 600:
        errors.append("SKILL.md has unfinished scaffold content")
    for section in REQUIRED_SKILL_SECTIONS:
        if section not in body:
            errors.append(f"SKILL.md missing section: {section}")
    for target in re.findall(r"\]\(([^)#]+)", body):
        if not target.startswith(("http://", "https://")) and not (root / target).exists():
            errors.append(f"Broken skill link: {target}")

    for language in LANGS:
        for relative in [
            f"references/languages/{language}.md",
            f"assets/tokens/{language}.css",
            f"assets/tokens/{language}.css",
        ]:
            file = root / relative
            if not file.is_file() or not read(file).strip():
                errors.append(f"Missing required language asset: {relative}")
            if file.is_file() and language not in read(root / "SKILL.md") and relative.endswith(".md"):
                errors.append(f"Skill does not mention {language}")
        css = read(root / f"assets/tokens/{language}.css") if (root / f"assets/tokens/{language}.css").is_file() else ""
        if css.count("{") != css.count("}"):
            errors.append(f"{language}.css has unbalanced braces")
        if "--" not in css:
            errors.append(f"{language}.css lacks design tokens")
        if not re.search(r"\[data-theme=[\"']dark[\"']\]", css):
            errors.append(f"{language}.css lacks a dark theme")
    for html_rel in ["site/index.html"]:
        html = read(root / html_rel)
        document_ids = set(re.findall(r'\bid="([^"]+)"', html))
        for attribute, value in re.findall(r'\b(id|href|src|aria-controls|aria-labelledby)="([^"]+)"', html):
            if attribute == "id":
                continue
            if attribute in {"aria-controls", "aria-labelledby"}:
                for target_id in value.split():
                    if target_id not in document_ids:
                        errors.append(f"{attribute} refers to missing id: {target_id}")
                continue
            if value.startswith(("http", "mailto:", "javascript:", "#")):
                continue
            target = (root / html_rel).parent / value
            if not target.exists():
                errors.append(f"Broken {attribute}: {value}")
        for language in LANGS:
            tab = f'id="tab-{language}"'
            panel = f'id="panel-{language}"'
            if tab not in html or panel not in html:
                errors.append(f"Missing accessible tab/panel for {language}")
        if html.count('role="tab"') != len(LANGS) or html.count('role="tabpanel"') != len(LANGS):
            errors.append("Tab and tabpanel counts must match the catalog")
        ids_found = re.findall(r'\bid="([^"]+)"', html)
        duplicates = {item for item in ids_found if ids_found.count(item) > 1}
        if duplicates:
            errors.append(f"Duplicate HTML ids: {sorted(duplicates)}")

    js = read(root / "site/js/data.js")
    if js.count("id:") < len(LANGS):
        errors.append("Catalog data is incomplete")
    for language in LANGS:
        if f'id: "{language}"' not in js:
            errors.append(f"Catalog does not list {language}")

    for source in re.findall(r"https://[a-zA-Z0-9./?=_#&-]+", read(root / "references/sources.md")):
        parsed = urlparse(source)
        if not parsed.netloc or not parsed.path:
            errors.append(f"Invalid primary source: {source}")

    for license_file in (root / "assets/fonts").glob("*LICENSE*"):
        licenses = read(license_file)
        if "SIL OPEN FONT LICENSE" not in licenses.upper() and "Apache" not in licenses:
            warnings.append(f"Inspect font license: {license_file.name}")

    return errors, warnings


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent)
    args = parser.parse_args()
    errors, warnings = validate(args.root)
    for warning in warnings:
        print(f"WARN: {warning}")
    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        print(f"Validation failed with {len(errors)} error(s).")
        return 1
    print("OK: 6 language guides, 6 token sets, accessible tab structure, local links, and skill metadata are valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
