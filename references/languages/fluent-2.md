# Fluent 2 — precise, layered, humane desktop software

**Direction:** focused and polished without looking sterile. The signature is a clearly structured desktop workspace: stable navigation, layered surfaces, fine strokes, controlled accent, and subtle depth. Acrylic is a supporting material, never a decorative default.

## Official foundations

- Fluent's [Layout guidance](https://fluent2.microsoft.design/layout) explains proximity: adjacent elements read as related, and more space around an element gives it more focus. It explicitly recommends whitespace and grouping over excessive divider lines.
- The official global spacing ramp uses a **4px base**. Values include `sizeNone: 0`, `size20: 2`, `size40: 4`, `size60: 6`, `size80: 8`, `size100: 10`, `size120: 12`, `size160: 16`, `size200: 20`, `size240: 24`, `size280: 28`, `size320: 32`, `size360: 36`, `size400: 40`, and `size480: 48`. The 2/6/10px steps exist for fine alignment such as icon padding; they do not invalidate the 4px base.
- Fluent's layout guidance covers grid, alignment, and responsive techniques. Use it to keep group relationships stable as windows resize. On Windows, prefer real WinUI/Fluent components and platform materials where native behavior and performance matter.
- Official React packages can implement real Fluent components for web projects. The CSS here is intentionally a compact, original demonstration rather than a drop-in rebuild of `@fluentui/react-components`.

## Visual system for a web interpretation

| Role | Light | Dark | Purpose |
| --- | --- | --- | --- |
| Window canvas | `#F1F3F6` | `#111317` | Quiet desktop background |
| Primary pane | `#FFFFFF` | `#1C2027` | Main working surface |
| Layered surface | `#F7F9FC` | `#242932` | Secondary panes, selected rows |
| Primary ink | `#1B1F25` | `#F4F6F9` | High-clarity reading |
| Secondary ink | `#566170` | `#B3BEC9` | Metadata |
| Accent | `#1558B0` | `#82B6FF` | Primary action and focus (chosen for contrast) |
| Stroke | `#D7DEE8` | `#353D48` | Deliberate pane/card boundaries |
| Acrylic tint | `rgba(250,252,255,.72)` | `rgba(29,34,42,.76)` | Window chrome/hero side panel over a calm backdrop |

This blue accent is a deliberate project choice, not a claim that Fluent is always blue. If the product's brand is purple or teal, change the accent role while keeping hierarchy and contrast intact.

- **Geometry:** crisp ~6–10px corners on operational controls and pane cards; ~10–14px on outer surfaces; avatars can be circular. Avoid full-pill inputs or floating glass bubbles. Crisp does not mean harsh: fine strokes and careful spacing carry the desktop feel.
- **Type:** `"Segoe UI Variable", "Segoe UI"` when available is the native Windows alignment. This demo uses bundled Inter and a mono for metrics/identifiers as a cross-platform web fallback. Use compact, legible sizes for tool chrome, bolder titles with restrained width.
- **Layers:** quiet canvas → white primary surface → lightly tinted nested surface → shadowed command surfaces/dialogs. A crisp border should explain an actual structural edge. Shadows are short and functional.
- **Acrylic:** use only for transient or chrome-like layers (command bar, navigation strip, spotlight/search) with variation beneath. Supply a nearly opaque fallback. Don't apply acrylic to a long form or dense table; protect reading with an opaque layer.
- **Composition:** an app shell with a slim left navigation rail, structured title/command area, a clear work surface, and secondary context with stable alignment. A hint of atmospheric gradient is appropriate behind chrome, not through all content.
- **Motion:** purposeful and brief; hover and selection are quiet and snappy, dialogs and flyouts preserve origin and layering. For this CSS demo, use 120–240ms transitions with a standard decelerate curve. Native WinUI/Fluent controls should use their own connected animation and motion tokens.

## Controls and states

- Filled accent button for the one primary command; neutral/outlined buttons for secondary commands, quiet navigation rows with a selected indicator.
- Inputs and text areas are rectangular with modest radius and a clear outline. On focus, show a high-contrast visible outline, not just a subtle gray shadow.
- Selected navigation and rows combine tint, weight, and/or an indicator rail. Disabled states use both contrast reduction and `disabled`; loading should keep layout stable.
- Hover states are visible but restrained. Rows, menu targets, and command bars should be easy to hit; don't shrink touch targets on narrow screens.

## Anti-pattern checklist

- White-on-white with no structural edges; thick black borders and harsh Office-ribbon mimicry; “Acrylic” on body copy and every panel; an unmodified default blue everywhere; giant marketing cards that ignore desktop productivity; tiny text justified as “dense.”
- Fluent isn't merely “Windows gray.” Its polish comes from information hierarchy, spatial rhythm, typography, and restraint.

## Acceptance checks

With the gradient and acrylic removed, is the workspace still clearly organized into primary work, navigation, and context? Does the accent guide action without coloring every icon? Does the layout hold at a narrow viewport without a cramped multi-column squeeze? Is text on every translucent surface readable without blur?
