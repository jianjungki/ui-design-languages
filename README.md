# Interface Field Guide · UI Design Languages

**One product, six points of view.** An interactive field guide and a Codex skill for applying six influential interface languages with fidelity:

- **Apple HIG —** floating, translucent chrome; calm content; nested curves; semantic color and one clear action.
- **Material 3 —** role-based tonal containers, a purposeful shape scale, and adaptive structure.
- **Fluent 2 —** crisp desktop hierarchy, layered surfaces, restrained acrylic, and a practical 4px-based rhythm.
- **Carbon —** genuinely square controls, uncompromising data alignment, compact density, and meaning-led color.
- **Atlassian —** clear side navigation, scannable work objects, and readable status for collaboration.
- **Ant Design —** familiar high-efficiency SaaS workflows built around filters, tables, forms, and feedback.

![The Interface Field Guide homepage and selected specimen](docs/previews/overview.png)

**Open the live field guide:** https://jianjungki.github.io/ui-design-languages/

## Try the field guide

The site is zero-build, uses local open-source fonts, and has no runtime dependencies. Open `site/index.html` directly, or serve it locally for the best experience:

```sh
python scripts/serve.py
```

Then open http://127.0.0.1:4173/site/. Use `--no-open` to avoid launching a browser automatically.

Click or use the arrow keys on the language tabs. Each specimen is an **original, interactive product scenario**, not a screenshot of a vendor UI:

| Language | Fictional product | Try this |
| --- | --- | --- |
| Apple HIG | Fieldnotes · a quiet places journal | Add a place and filter notes by Coast / Forest |
| Material 3 | Sprout · a small garden ritual | Log today's care; change from 7 to 8 days; filter plants |
| Fluent 2 | Arbor · a daily focus workspace | Search tasks, check them off, start or stop a focus session |
| Carbon | Northstar · a service operations console | Filter to needs-attention services, select Checkout, refresh metrics |
| Atlassian | Tandem · a website launch board | Add work, select a card, filter to your work, scroll the phone board sideways |
| Ant Design | Orbital · a customer directory | Search, apply the Overdue status filter, see empty states, select a customer, reset |

The host also includes a three-question starting point, a working light/dark theme switch, deep links such as `#carbon`, and a copyable install command. The specimen changes are in-session; they reset on refresh.

Read the [design notes](docs/DESIGN.md) for the rationale and the boundary between official guidelines and the repository's web adaptations.

## Use it as a Codex skill

The repository root is a self-contained skill. Codex reads `SKILL.md` when invoked with `$ui-design-languages`. Clone it directly into your skills directory:

```sh
git clone https://github.com/jianjungki/ui-design-languages.git ~/.codex/skills/ui-design-languages
```

On Windows PowerShell:

```powershell
git clone https://github.com/jianjungki/ui-design-languages.git "$HOME\.codex\skills\ui-design-languages"
```

Start a new Codex session or let your client refresh its skill list, then try:

> Use $ui-design-languages to redesign our customer dashboard for a dense operations team, keeping the data and flows intact.

Or ask it to implement a calm personal reading app, compare Apple HIG with Fluent 2 for a Windows planner, or review a Carbon-style table. The skill routes to one primary language, reads only the relevant deep reference, and applies practical tokens, components, interaction states, and verification checks. It can recommend a narrow hybrid when there is a concrete reason, without blending unrelated design systems into a collage.

### What is inside

```text
.
├── SKILL.md                     # Trigger, decision workflow, build rules, quality gate
├── agents/openai.yaml            # UI metadata for skill lists
├── references/
│   ├── routing.md                # Fit heuristics, tradeoffs, useful hybrids
│   ├── sources.md                # Official primary references
│   ├── verification.md           # Visual, accessibility, and behavior checks
│   └── languages/*.md             # Six detailed, self-contained guides
├── assets/
│   ├── icon.svg
│   ├── tokens/*.css               # Original themeable tokens for each language
│   └── fonts/                     # Bundled latin fonts + licenses for offline rendering
├── site/                          # Interactive field guide and six original apps
├── .github/workflows/             # Pages preview + quality checks in CI
├── scripts/
│   ├── serve.py                   # Local static preview
│   ├── validate.py                # Catalog, markup, token and link validation
│   ├── check_contrast.py          # Foreground/background contrast calculator
│   └── capture.py                 # Documentation screenshot helper
├── tests/test_repository.py
└── docs/
    ├── DESIGN.md
    └── previews/                  # Captured from the running site
```

Each language guide includes an official anchor, a direction, token rationale, component and state guidance, motion notes, anti-patterns, and acceptance checks. The guides name their sources rather than implying a vendor endorsement. The repository includes all six balanced sets of tokens in `assets/tokens/`, not a single blended visual theme.

## Verify and contribute

```sh
python scripts/validate.py
python scripts/check_contrast.py "#161616" "#FFFFFF"
python -m unittest discover -s tests -v
node --check site/js/site.js
```

No build step is required. Fonts and sample data are local; normal web access is only needed to open the linked primary sources. The test suite uses Python's standard library and Node.js to test the data module. Browser screenshots are generated with Playwright/Chromium on demand; Playwright is not a runtime dependency of the field guide.

For browser verification: run `python scripts/serve.py --no-open`, then optionally `python scripts/capture.py --port 4173 --wide` in another terminal. Screenshots are stored in `docs/previews/`; the capture helper resolves that path relative to the repository, so it works regardless of your current working directory.

## Scope and credits

The design notes are educational interpretations. For production:

- Use Apple's native SwiftUI/UIKit/AppKit components and materials on Apple platforms.
- Use public Material 3, Fluent, Carbon, Atlassian, and Ant packages where appropriate; verify current APIs and accessibility requirements.
- Treat the demo's handpicked palette values as an example, not as a vendor's official token set. Material 3 apps should generate complete tonal roles with the official Material color utilities.

There is no affiliation with or endorsement by Apple, Google, Microsoft, IBM, Atlassian, or Ant Group. Brand names identify the design systems referenced. The original project code and prose are [MIT licensed](LICENSE). Bundled fonts are covered by their licenses in [assets/fonts](assets/fonts/); see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

See [docs/previews](docs/previews/) for desktop and narrow-width captures and [references/sources.md](references/sources.md) for the public references.
