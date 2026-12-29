# IBM Carbon — rigor, density, and decisive data

**Direction:** exact, calm, serious. The signature is disciplined alignment and information density: almost no decorative rounding, strong grid structure, crisp typography, clear focus on data. “Professional” comes from how quickly someone can compare and act, not from applying black and calling it Carbon.

## Official foundations

- [Carbon spacing](https://carbondesignsystem.com/building-blocks/foundations/spacing/overview) uses multiples of 2, 4, and 8 with its own spacing scale. Its `$spacing-01` through `$spacing-13` values are 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, and 160px in the documented scale.
- Carbon's 2x Grid is an 8px mini-unit system with a 16px major grid, responsive column counts, and grid modes such as wide, narrow, condensed, and full-width. The spacing page specifically demonstrates a 12-column fluid grid; don't confuse that with Ant Design's 24-column raster.
- Use Carbon's own tokens, themes, type tokens, data visualization palette, and components when implementing with the official library. White, gray, and blue in this specimen are original adaptations, not the full official Carbon themes.
- Carbon is associated with IBM's enterprise design language, but the system should support the product's data and tasks rather than use IBM branding.

## Visual system for a web interpretation

| Role | Light (white theme) | Dark (project interpretation) | Purpose |
| --- | --- | --- | --- |
| Canvas | `#F4F4F4` | `#161616` | Layer distinction |
| Main surface | `#FFFFFF` | `#262626` | Data area |
| Secondary surface | `#F4F4F4` | `#333333` | Header strips, grouping |
| Primary ink | `#161616` | `#F4F4F4` | Labels, values |
| Secondary ink | `#525252` | `#C6C6C6` | Explanations |
| Structural ink | `#161616` | `#161616` | Selected navigation/table head |
| Action blue | `#0F62FE` | `#78A9FF` | Focus trim, interactive cue |
| Interactive blue for text | `#0043CE` | `#78A9FF` | Passes 4.5:1 on white/canvas for links |
| Stroke | `#C6C6C6` | `#525252` | Input/table boundary |

Note the distinction between a vivid accent used for large focus trim and a darker blue for small text. `#0F62FE` on white does not reach 4.5:1 for normal body text; check the actual pair before choosing an accent for labels.

- **Geometry:** **0px operational radius**: buttons, inputs, tables, cards, search fields are square. Circles can still appear for avatars or status glyphs where that form carries meaning. Do not accidentally soften it with 4px “for polish”.
- **Type:** IBM Plex Sans is the family associated with Carbon; the demo bundles the official open-source Plex variable Latin font. Use compact body sizes for the interface with strong hierarchy and readable line height. Pair with tabular numbers in data-heavy tables. No huge decorative serif display inside the work surface.
- **Density:** the demo uses a productive register: compact 36–44px control bands, 40–48px table rows, clear content spacing. Avoid both airy landing-page gaps and unreadably tiny text. For a more relaxed experience, switch to Carbon's real expressive style instead of randomly increasing padding.
- **Color:** mostly neutral; blue is for interaction and focus, red/amber/green only for explicit status with text/icon labels. In dense charts, assign each role distinct lightness or pattern. Never rainbow-code decorations around the data.
- **Grid and hierarchy:** persistent, unboxed navigation region; strong grid lines and horizontal rules; headings and column edges align; numeric data is right-aligned, units and precision stable. Use background layers and structural rules instead of shadows.
- **Motion:** motion is functional: feedback for rows/actions, expanding panels, focus transitions. Avoid floating bounce, glow, and parallax. Use 100–180ms state transitions in this web interpretation; native Carbon follows its official motion tokens.

## Controls and states

- Primary action is a blue square-corner filled button; secondary is outlined or tertiary; icon-only toolbar actions have an accessible name.
- Square fields show a crisp border; focus has a strong 2px ring with adequate separation from the field edge. Selected rows use a visible left/background/weight treatment, never color alone.
- Hover and selection can use subtle background changes. The data itself must dominate hover styling.
- Provide disabled states, empty/loading states that preserve row structure, and an inline error with text. Avoid tooltip-only essential values. Table headers should be `<th scope="col">`.

## Anti-pattern checklist

- Rounded cards and gradient buttons; giving a normal website high contrast black/white and calling it Carbon; crowded tiny text without scan structure; applying 12+ colors to metrics; copying “IBM” naming or logo; 0px on everything including circular avatars and status icons just to obey a cliché.
- Carbon is a data-first discipline: alignment, density, font, and interaction clarity must do the heavy lifting.

## Acceptance checks

Are primary controls and surfaces genuinely square? Is the data grid aligned and easy to scan with a stable baseline? Can someone find an abnormal row and identify the failing service without decoding color? Does the design still work at 200% text/zoom without overlapping fixed-height cells?
