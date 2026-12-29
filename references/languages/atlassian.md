# Atlassian Design — clear navigation, work objects, and status

**Direction:** collaborative, open, legible. The signature is a calm workspace: an immediately readable side navigation, work appearing as cards, lists, and queues, and status badges that clarify progress without turning the UI into a rainbow spreadsheet. Work gets done, not just displayed.

## Official foundations

- Atlassian's [Spacing foundation](https://atlassian.design/foundations/spacing/) uses an **8px base unit** and semantic tokens: `space.0 = 0`, `space.025 = 2`, `space.050 = 4`, `space.075 = 6`, `space.100 = 8`, `space.150 = 12`, `space.200 = 16`, `space.250 = 20`, `space.300 = 24`, `space.400 = 32`, `space.500 = 40`, `space.600 = 48`, `space.800 = 64`, and `space.1000 = 80` px.
- The suffix is a percentage of the base unit: `space.200` means 200% of 8px = 16px. Its [usage guidance](https://atlassian.design/foundations/spacing/) groups values into small, medium, and large ranges. Tokens, not arbitrary one-off gaps, should drive component and layout spacing.
- Atlassian publishes broader foundations for layout, color, typography, radius, elevation, border, and motion. Prefer Atlassian's React components or official tokens in production for real control behavior. The web specimen here is an original interpretation aimed at the recognizable collaboration pattern.
- Preserve the collaboration semantics: who owns an item, what stage it is in, and what needs attention. A pretty board without clear work state fails the language's central job.

## Visual system for a web interpretation

| Role | Light | Dark (project interpretation) | Purpose |
| --- | --- | --- | --- |
| App background | `#F4F6F9` | `#10151F` | Quiet shell, calmer than pure white |
| Main surface | `#FFFFFF` | `#1B2431` | Board/list workspace |
| Navigation | `#F0F3F8` | `#151D2A` | Persistent, readable side region |
| Ink | `#18243A` | `#F0F4FA` | Headings and body |
| Muted ink | `#5A687C` | `#B2C0D2` | Secondary text |
| Brand blue | `#1357C5` | `#8AB4FF` | Selected navigation and primary actions |
| Blue-toned surface | `#E5EEFF` | `#203C69` | Selected items, neutral blue labels |
| Border | `#D9E0EA` | `#334155` | Quiet structural separation |

Status roles must pair readable text with a clear semantic label and a consistent shape/color. Example original palette: In progress `#DDEAFF` bg / `#17458C` ink; Review `#E9DEFD` / `#52348A`; Done `#D8F2E3` / `#145638`; Blocked `#FFE2D9` / `#842E16`. Check every role pair and include a symbol or text label, never color alone.

- **Geometry:** ~8–12px on panels and work cards, ~6px on compact buttons/badges or pill-shaped status labels, avatars circular. Avoid both aggressive zero radius and full rounded bubbly cards; 4px or less can look like a different system. Keep radius family small and proportional.
- **Type:** calm, readable sans; a web fallback stack with Inter is fine. Strong left alignment and clear weight contrast matter more than an imitation font. Titles should help scanning; metadata stays short.
- **Composition:** persistent navigation rail, concise workspace header, then board/list. Use clear lanes with a quiet neutral background, work cards that group their own metadata without heavy borders, and a prominent action to add work. A right-side context panel can bring calm to complex items but shouldn't crowd medium screens.
- **Color:** mostly cool neutrals and one blue selection family. Reserve distinct status hues for state. Avoid a gradient in every card; the energy is in the thoughtful typography and airy grouping.
- **Elevation:** flat navigational regions with gentle surface separation; cards may get a fine border or restrained low shadow. Hover/focus should reveal interactivity without jumping layouts.
- **Motion:** short transitions for board movement, filter changes, adding work, and drawer open/close. 150–240ms in this CSS web interpretation. Preserve focus when adding items and announce changes in a live region. Animate position only where it explains what moved; respect reduced motion.

## Controls and states

- Navigation uses a strong selected row with a visible icon, weight, and background. Keep hover visible but subordinate.
- Work cards are semantic buttons/links or contain one obvious primary action; don't nest unrelated click targets. Include ID, title, owner/avatar with text alternative, status, priority, and counts only if useful.
- Filters use clear selected states and accessible names; search has a visible or programmatically associated label. Empty lanes show a specific next action (“Nothing waiting for review”), not just blank space.
- Primary/add action uses the brand blue; destructive actions are not visually primary. New items should persist locally during the session to demonstrate behavior.

## Anti-pattern checklist

- Generic gray Kanban with three pastel columns; cramped card stacking; status encoded only by color; a blue skin pasted on a generic dashboard; navigation that disappears at narrow width without a usable alternative; decorative confetti or cartoon badges undermining readability.

## Acceptance checks

Can someone identify current workspace, selected navigation destination, work state, and next action at a glance? Do cards have enough space and clear ownership? Does adding, filtering, and moving work work with keyboard support and announce state changes? Are status colors distinguishable and labeled in both themes?
