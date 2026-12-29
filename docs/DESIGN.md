# Design notes

## The idea

The guide should feel like a good design annual: considered, a little editorial, and quiet enough that six different visual systems can be the actual subjects. The host uses warm paper, deep ink green, a bright serif for the emotional line, and a restrained sans for the information around it. The six demos then change their entire visual grammar inside a consistent observation frame.

The host does **not** apply one of the six vendor looks to itself. That keeps the guide neutral and makes the differences in the specimens easier to perceive.

## The six directions

| Language | Scenario | What the scenario asks for | Signature expressed in the build |
| --- | --- | --- | --- |
| Apple HIG | Fieldnotes, a shoreline journal | Save a small number of meaningful places without making the interface the star | A large illustrated content moment, semantic restrained accent, soft serif display, floating glass rail and badges, nested curves, a compact native-feeling primary pill |
| Material 3 | Sprout, a garden-care ritual | Turn a small daily action into something warm, clear, and repeatable | Iris/coral/mint tonal containers with distinct roles; asymmetric rounded greeting and action surfaces; chips with visible selected states; adaptive stacked mobile layout |
| Fluent 2 | Arbor, a daily focus workspace | Help a desktop worker see what matters and start the next block | Quiet layered app shell, left navigation with accent selection rail, acrylic-like command bar over subtle atmosphere, crisp borders, blue focus card, a large clear type ramp, working task progress and focus timer |
| Carbon | Northstar, a service operations view | Show at a glance what is healthy and what needs intervention | True 0px geometry for operational elements, Plex/Plex Mono typography, rigid grid and tabular figures, header bar, high-contrast table header, compact rows, a clear critical banner, bar-style trends, color plus labels |
| Atlassian | Tandem, a website launch board | Make the state and ownership of team work visible without heavy chrome | Open cool sidebar, workspace selector, board columns with restrained dot markers, work cards with type/point/avatar metadata, labeled statuses, clear primary action, mobile horizontal board as a focusable region |
| Ant Design | Orbital, a customer directory | Move from a broad account list to the right record quickly | App rail, breadcrumb top bar, compact KPI summaries, labeled search and status controls, real table with plan/status/amount/recency, selection quick-view, explicit empty state, reset action |

All six scenarios use fictional names and original CSS/HTML artwork. They are not screenshots or clones. They implement a focused slice of each language, not every official component.

## Tokens and truthful adaptations

The CSS token files in `assets/tokens/` are original, themeable starter variables. They encode semantic roles such as ink, surface, accent, border, focus-adjacent action contrast, and status containers. They are intentionally small enough to read.

**Official anchors** in the guides include Apple HIG's hierarchy, material and typography principles; Material's role-based color and canonical layout approach; Fluent's 4px-based global spacing ramp; Carbon's spacing scale and 2x Grid context; Atlassian's 8px base and space-token naming; and Ant Design's documented 8px grid unit, 24-column raster, and unified design-board practice.

**Original choices** include the specimen palettes, simplified type scales, rounded web radii, and local interpretation of motion durations. The guides label these. A web demo is not proof of compliance with every vendor's component spec. Production code should use native/system components or official packages where available.

## Interaction as part of the design

Each specimen contains a primary task, and the task's result is observable:

- Fieldnotes persists an added count across refreshes in the same tab and filters notes. It announces the result for assistive technology.
- Sprout increases the care streak once per page state, turns the action into a confirmed state, and filters the plants. Its empty state is reachable from the realistic filters.
- Arbor's checkboxes update the ring and remaining count. Search filters tasks. The focus button starts a short demonstration of counting down and can be stopped; it does not claim to persist a real productivity session.
- Northstar filters to the relevant service, highlights rows, shows an inline runbook hint, and refreshes with feedback. Charts are illustrative and not a substitute for accessible real data.
- Tandem adds a work item to a selected column, selects cards, filters to “My work,” and updates column counts. Its narrow viewport becomes a horizontally scrollable focusable board region so the lane model stays intact rather than collapsing into tiny columns.
- Orbital supports text and status filtering together, has a distinct no-results state with a clear-filters action, selection styling with text detail, and reset. “New customer” focuses the existing in-specimen Juniper Works trial as a demonstration (it does not create a fake backend record).

The catalog, tabs, theme switch, brief recommendation, installation copy control, and keyboard interaction are implemented in `site/js/site.js`; data is in `site/js/data.js`. There is no external runtime dependency.

## Accessibility choices

- The page has one h1, semantic landmarks, skip link, native buttons/inputs/select and an accessible tablist with arrow/Home/End navigation. Panels are assigned `tabindex="0"` for scrollable region access and standard tab semantics.
- Icon-only controls have accessible names. Native table headers use column scope. Status labels include text as well as color; trends have accessible labels.
- The host uses `:focus-visible` with a distinct double ring. Specimens receive stronger shared focus styling adapted for light/dark surfaces.
- A theme switch updates `data-theme`, semantic colors, and accessible labeling. It respects a saved user choice or the OS light/dark preference on first load.
- The CSS supports `prefers-reduced-motion`; transparent Apple surfaces have an opaque fallback if backdrop filtering is unavailable; status and system-conveyed meaning do not depend only on hue.
- Potential limits: the translation layer is English-only in this edition; actual vendor components should be used for a production-native app; CSS contrast tests cover base opaque token pairs, while gradients, glass over arbitrary imagery, and vendor component internals need separate real-device review.

## Verification performed

- Run `python scripts/validate.py`, which checks skill frontmatter and scope, six language guides and CSS token sets, local references, unique ids, and tab/panel linkage.
- Run `python -m unittest discover -s tests -v`, which covers the six-item catalog, guide structure, square Carbon tokens, Apple glass fallback, HTML semantics, utility contrast math, and light/dark base token pairs (normal-text 4.5:1 threshold).
- Run `node --check` on both JavaScript files.
- Browser-test Chromium against a local HTTP server: no console/page errors, local fonts loaded, six tabs switch content, six specimens exercise their main flows, light/dark switch works, deep links restore a language.
- Inspect 1440×1000 and 390×844 captures saved in `docs/previews/`. Check panel bounds, body horizontal overflow, and visible controls for layout defects.

The interactive field guide is a teaching surface. Validate the exact fitting, platform APIs, screen-reader behavior, localization, performance, and legal/brand constraints for your own product before shipping.
