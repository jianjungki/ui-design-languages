# Apple HIG — clarity through hierarchy and floating chrome

**Direction:** calm, precise, tactile. Content is the hero; the interface is a restrained layer that makes the task easier to reach. The signature is floating, translucent navigation and controls over coherent content, not a translucent card on every surface.

## Official foundations

- HIG Layout recommends ordering content by importance, aligning to support scanning, grouping related items, using progressive disclosure, and separating controls from content. Current Apple guidance distinguishes **Liquid Glass** (a functional layer for controls and navigation) from standard materials used to structure content. See [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) and [Materials](https://developer.apple.com/design/human-interface-guidelines/materials).
- Use semantic and dynamic system colors. A color names a purpose, not a fixed appearance; it adapts with light/dark mode, vibrancy, and accessibility settings. Don't use one color for different meanings. Check legibility over translucent surfaces. See [Color](https://developer.apple.com/design/human-interface-guidelines/color).
- Use system text styles and the platform's typeface. HIG gives recommended defaults and minimums; for iOS/iPadOS that is 17 pt default and 11 pt minimum, macOS 13 pt and 10 pt. Support Dynamic Type, allow text to wrap, and reflow rather than crop. See [Typography](https://developer.apple.com/design/human-interface-guidelines/typography).
- Layout follows available space and size classes, safe areas, and system guides. Don't choose layout by device name or orientation when size information is available. Prefer platform-native SwiftUI/UIKit/AppKit APIs in production.

## Visual system for a web interpretation

The values below are original web-adaptation tokens, not native Apple color values.

| Role | Light | Dark | Purpose |
| --- | --- | --- | --- |
| Canvas | `#F3F2EE` | `#111318` | Calm backdrop for large content |
| Primary ink | `#1D2530` | `#F5F6F8` | Text that must remain crisp |
| Secondary ink | `#526172` | `#B7C2CF` | Metadata, supporting labels |
| Accent | `#0066D6` | `#74B7FF` | One clear action or selection |
| Glass chrome | `rgba(251,251,249,.72)` | `rgba(28,32,40,.68)` | Controls/navigation only, over varied content |
| Glass rim | `rgba(255,255,255,.86)` | `rgba(255,255,255,.16)` | Fine inner edge; not a heavy outline |

- **Geometry:** generous radii use nested proportions (outer ~32–40px for primary clusters, ~16–22px for media, capsule only for compact controls). Concentric radii matter: an inner object shouldn't bulge past its parent.
- **Type:** `-apple-system, BlinkMacSystemFont, "SF Pro Display"` when available; this demo uses bundled Inter as a web fallback. Large display text has tightened tracking, body text stays comfortable, metadata is quiet. Don't imitate Apple's marketing headlines in a productivity screen.
- **Color:** neutral canvas dominates. Use one accent per view. Rich color lives in content/album art/imagery, not in endless colored containers. Use solid roles when translucency would hurt legibility.
- **Composition:** a main focal canvas; navigation sits in a floating side rail or bottom bar. Secondary panels are compact and subordinate. Prefer a bold editorial heading and ample space over a dashboard grid.
- **Elevation and borders:** glass with backdrop filtering sits above content. Cards use surface contrast and soft shadow sparingly. A faint 1px highlight rim adds optical polish; avoid thick glowing strokes.
- **Motion:** short, soft, interruptible transitions. Use fade/scale for selection, `cubic-bezier(.2,.8,.2,1)`. In native apps prefer system animation; here 160–280ms is a web interpretation. With reduced motion enabled, transitions become instantaneous.
- **Iconography:** simple consistent strokes with rounded terminals, obvious hit areas. Avoid mixing emoji, filled icons, and thin line icons.

## Controls and states

- Primary controls: compact capsules or rounded rectangles with crisp centered labels. Tinted fill for primary, quiet neutral or clear fill for secondary.
- Toggle should show selection with both fill and text weight, not only hue. Focus uses a high-contrast double-ring that stays clear over media.
- Glass must have a solid fallback under `@supports not (backdrop-filter)`, forced-colors, and a user's increased-contrast/opaque theme. Never put long-form small text directly over busy imagery.
- Selected items use a soft tinted pill; hover adds subtle tint. Provide unmistakable pressed feedback and logical keyboard focus.

## Anti-pattern checklist

- Glass everywhere including tables and body copy; a blue-purple gradient with huge white cards; stock “Apple” words and fake Apple logos; tiny low-contrast metadata; too many pills; a Mac-looking mockup that ignores keyboard users.
- Don't claim this CSS is Liquid Glass or uses SF if it is not available. For actual Apple platforms, use native materials and typography rather than shipping this approximation.

## Acceptance checks

At first glance, is there a clear, calm focal content area and a visibly separate control layer? If all elements are equally framed cards, strengthen content hierarchy and reduce chrome. With backdrop-filter disabled, is every label still readable? With keyboard only, can someone choose a collection and use its primary action?
