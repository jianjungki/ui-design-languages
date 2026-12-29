# Primary sources

Accessed 2026-12-29. These are references for principles and official dimensions. Hex colors, demo scenes, simplified radii, and web CSS in this repository are original teaching examples, not claims about each vendor's full product token set.

| System | Source used | How it informs the guide |
| --- | --- | --- |
| Apple HIG | [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Color](https://developer.apple.com/design/human-interface-guidelines/color), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) | Hierarchy and progressive disclosure; size classes and Dynamic Type; Liquid Glass as a distinct functional layer for controls and navigation; semantic system colors and legibility over materials |
| Material 3 | [Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples/overview), [Material Web theming](https://github.com/material-components/material-web/blob/main/docs/theming.md), [Material color utilities](https://github.com/material-foundation/material-color-utilities) | Layout classes, role-based color and theme tokens. The M3 site is client-rendered, so official source/package materials were used to corroborate color-system concepts. |
| Fluent 2 | [Layout](https://fluent2.microsoft.design/layout) | Proximity and grouping, hierarchy through empty space, the global 4px-based spacing ramp, grid, alignment, and responsive techniques |
| IBM Carbon | [Spacing](https://carbondesignsystem.com/building-blocks/foundations/spacing/overview), [2x Grid](https://carbondesignsystem.com/building-blocks/foundations/2x-grid/overview/) | Spacing tokens based on multiples of 2, 4, and 8; 12-column fluid grid context; density appropriate for enterprise interfaces |
| Atlassian Design | [Spacing](https://atlassian.design/foundations/spacing/) | 8px base unit, named space tokens, ranges for small/medium/large use, and deliberate use of tokens rather than raw values |
| Ant Design | [Layout](https://ant.design/docs/spec/layout/) | 8px grid unit, 24-column raster, unified design-board design convention, and common layout scales |

## Reading the sources critically

- Vendor documentation changes. Verify current code-facing APIs, component states, and accessibility requirements before production adoption.
- Layout pages do not define a complete component library. The references here synthesize a coherent visual direction without pretending to reproduce every component.
- “Liquid Glass,” “Material,” “Fluent,” and other names belong to their respective owners. This is an independent, unaffiliated educational project. Brand names are used for identification and commentary.
- The six specimen apps and all names and data in them are fictional. The shell, specimens, tokens, scripts, and copy were created for this project.
