# Verification

Verification answers two different questions: does the interface work, and does it express the chosen language? Check both.

## Visual direction

- Hide the names and logos. Could a reviewer still recognize the intended language from geometry, hierarchy, color roles, and component emphasis? If not, strengthen the selected reference's signature rather than adding more decoration.
- Does anything belong to another system accidentally? Examples: glowing gradients on a Carbon table, pill-shaped data filters in an HIG-native toolbar, or four competing corner radii in one Atlassian board.
- Is the visual hierarchy visible at a glance? The selected focal object should be the most salient thing. Secondary decoration should not compete with it.
- Do additions earn their place? Remove ornamental borders, shadows, gradients, and glass effects that do not clarify grouping or elevation.

## Interface and accessibility

- Use landmarks, headings, buttons, labels, and tables with their native meaning. Give icon-only controls an accessible name. Mark decorative graphics as hidden.
- Tab through the interface. Every interactive control needs a visible `:focus-visible` state and logical order. Check that the selected filter communicates `aria-pressed` or an equivalent selected state.
- Check normal text at 4.5:1 and large text at 3:1 in every color scheme the product offers. Check boundaries and focus indicators at 3:1 against adjacent colors. A value passing on an opaque swatch may fail on the actual translucent background.
- Do not convey status, selection, required fields, or errors by color alone. Add text, shape, an icon, or a programmatic label.
- Confirm content remains usable at 200% zoom and with enlarged text. Check long labels and translated strings. Avoid fixed heights around text; do not turn off pinch zoom.
- Test reduced motion. Do not move or fade essential text purely for entrance animation. With motion disabled, the interface should still communicate state changes.
- For custom pointer or keyboard interactions, support both. Preserve a visible, deliberate fallback for glass/backdrop blur, and keep controls legible in increased contrast.

## Implementation checks

- Use stable tokens; avoid scattering near-duplicate hex values. Keep primitive tokens distinct from semantic roles.
- Keep hover, focus, pressed, selected, disabled, loading, empty, and error states where applicable. A disabled control should look unavailable and not respond to activation.
- Test the main flow, not only the initial screen. For the specimen site, change language tabs, use each demo's main control, filter/search, reset, and reload on a deep link.
- Check at a phone-width viewport and desktop width. Look for overlapping controls, content clipped by a fixed-height stage, horizontal scroll traps, and text outside its container.
- Run `python scripts/validate.py` and `python -m unittest discover -s tests -v` from the repository root.
- Exercise changed scripts directly. Use `scripts/check_contrast.py "#1F4E79" "#FFFFFF"` as a quick check; it is a helper, not a full accessibility audit.

## Reporting

Summarize the lead language, the main changes, checks actually run, and any unresolved limitations. If browser rendering was unavailable, say so; static tests do not establish visual quality.
