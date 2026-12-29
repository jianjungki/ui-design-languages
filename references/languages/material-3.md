# Material 3 — roles, tonal surfaces, and shape rhythm

**Direction:** friendly, systematic, usefully expressive. The signature is purposeful color roles and tonal containers, combined with a small range of shapes that help express interaction and hierarchy. Pills are only one part of the system.

## Official foundations

- Material 3 uses canonical layout classes to adapt across compact, medium, and expanded windows. Use available space to choose navigation and pane patterns rather than scaling a single desktop mockup down. See [Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples/overview).
- Material's color system is based on tonal palettes and **roles**. Primary, on-primary, primary-container, on-primary-container, surface, and related roles encode contrast relationships rather than arbitrary colored blocks. For implementation use the official Material Web components and theme system. See [Material Web theming](https://github.com/material-components/material-web/blob/main/docs/theming.md) and [material-color-utilities](https://github.com/material-foundation/material-color-utilities).
- Roboto is an appropriate web fallback for an M3-influenced demo, but it does not substitute for a brand typeface on Android or a complete implementation of Material component behavior.
- Material has its own state layers, elevation levels, shape scale, motion easing, and accessibility requirements. Those are implementation details to verify in current official docs and packages; this guide does not claim to restate all of them.

## Visual system for a web interpretation

The demo uses an original **iris / coral / mint** palette and hand-chosen tonal roles. It is not a copy of the default Material baseline palette.

| Role | Light | On-role | Notes |
| --- | --- | --- | --- |
| Primary tonal container | `#E2DEFF` | `#2E245D` | Highlighted selection or focus content |
| Secondary tonal “coral” container | `#FFDAD3` | `#62221A` | Energetic but soft supporting surface |
| Tertiary tonal “mint” container | `#C7F0DD` | `#123D2C` | Third semantic group, used sparingly |
| Surface | `#FCF8FF` | `#232029` | Main canvas |
| Surface-container-high | `#F1ECF8` | `#232029` | Grouping and secondary surfaces |
| Primary action | `#3E3590` | `#FFFFFF` | Filled emphasis action |
| Outline | `#7D7789` | — | Form boundaries |

For a production app, generate full role sets for light and dark from a source palette with Material Color Utilities instead of assuming these few CSS custom properties are complete. Check the actual composited foreground/background pairs.

- **Shape scale:** use a small deliberate family: ~10–12px for small details, ~18–22px for groups, ~28–32px for feature surfaces, and full pill for selected chips/status/buttons when appropriate. Containers can be expressive; text rows need not be pills simply because Material is mentioned.
- **Color:** the canvas should still make content easy to parse. Tonal containers are semantic groupings, not a rainbow of arbitrary KPI cards. On-colored text must contrast with its container. Reserve highest emphasis for the primary action.
- **Type:** clean humanist/geometric sans, strong weight contrast, moderate tracking. Use size and weight to set clear roles. Don't make every label uppercase; Material is not synonymous with terminal typography.
- **Layout:** adaptive panes with clear navigation regions. On phone, stack naturally and move navigation to a compact bar or alternative control. Keep primary actions reachable with thumb/keyboard.
- **Elevation:** tonal difference first, level shadows second. Soft shadow is for elevated objects like floating actions or active dialogs, not every list row.
- **Motion:** Material uses expressive and standard easing families, with state changes and shared elements to anchor continuity. For this web specimen, 180–360ms and ease-in-out/standard curves are a reduced adaptation. Respect reduced motion. In an actual Android app, use Compose Material 3 motion specs and components.

## Controls and states

- Filled buttons for main action, tonal/filled-tonal for lower emphasis, outlined for alternatives, text for lightweight action. Make the hierarchy visible in one screen.
- Filter chips are pill-shaped with clear selected/unselected states. Provide `aria-pressed` when represented as toggles, and a check or selection symbol so meaning isn't color-only.
- Inputs have a clearly labeled boundary and a focus ring/state that uses more than hue. Avoid ghost inputs on busy backgrounds.
- Show hover, pressed ripple-like feedback or a non-ripple equivalent, visible focus, and meaningful disabled states. Do not fake ripples if platform conventions expect a native one; native Material components are preferred for production.

## Anti-pattern checklist

- Purple gradient as “Material”; every card floating with a shadow; arbitrary pastel rainbow with no roles; oversized pills on every label and input; weak pale text on bright primary yellow/coral; desktop navigation crushed into phone width.
- The aesthetic must survive switching to a different harmonious palette; if it only reads as M3 because it is purple, the system isn't doing the work.

## Acceptance checks

Can you identify which tonal container owns each content group and why? Are shape and color doing different jobs instead of both decorating everything? At phone width, does navigation adapt while the primary task remains obvious? Are contrast pairs checked in their actual state and theme?
