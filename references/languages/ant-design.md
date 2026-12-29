# Ant Design — predictable SaaS workflows with a precise grid

**Direction:** capable, straightforward, orderly. The signature is familiar back-office flow: a clear navigation shell, discoverable filters, a well-organized data table, immediate form and feedback conventions. The goal isn't to copy Ant's default blue blindly; it is to use a dependable enterprise grammar so users can act without learning new tricks.

## Official foundations

- Ant's [Layout design guidance](https://ant.design/docs/spec/layout/) starts from unified canvas dimensions and adaptation, then grid units, raster, and common scales. Its grid base unit is **8px**, with examples showing **1440px** design-board width.
- Ant uses a **24-column grid/raster**. In the documented example the 1168px content area is split into 24 columns with a fixed gutter while column width flexes within a range. Keep this distinct from Carbon's documented 12-column fluid grid or Fluent's layout grid.
- Ant's public React component library (`antd`) is the right way to ship real Ant components in a React product. This repository uses original lightweight semantic controls to make its standalone demos dependency-free; that is a visual adaptation, not a replacement implementation of Ant.
- Ant is stronger when configured by token and semantic component hierarchy than by overriding every control with custom CSS. Use its current ConfigProvider/theme capabilities and accessibility support in production.

## Visual system for a web interpretation

| Role | Light | Dark (project interpretation) | Purpose |
| --- | --- | --- | --- |
| Canvas | `#F2F5F9` | `#0F131B` | Page background |
| Surface | `#FFFFFF` | `#171D29` | Tables, forms, content blocks |
| Subtle surface | `#F7F9FC` | `#202838` | Table headings and inactive regions |
| Primary ink | `#152033` | `#F3F6FB` | Main text |
| Secondary ink | `#586579` | `#B2BECF` | Helper text |
| Primary | `#1558C9` | `#86B4FF` | Primary buttons and links |
| Primary hover | `#0E46A8` | `#A6CBFF` | Hover feedback |
| Primary subtle | `#E9F1FF` | `#213555` | Selected rows, subtle highlights |
| Border | `#D8E0EC` | `#364357` | Cell dividers and fields |

For actual Ant applications, use official tokens such as `colorPrimary`, `colorBgContainer`, and `colorBorderSecondary` and validate both light and dark algorithm outputs. The above are simplified project variables, not copies of Ant's complete theme.

- **Geometry:** ~6–8px on buttons and inputs, ~10px on cards/panels and modals, circles for avatars. Small, consistent, unobtrusive rounding is the goal. Don't turn inputs and every tag into oversized capsules; data grids gain clarity from crisp structure.
- **Type:** clear UI sans with comfortable body size and concise labels. This demo uses Inter as a cross-platform fallback. Use weight and place for hierarchy, avoid alternate display faces that don't suit a workbench. Align numeric columns consistently.
- **Layout:** stable side navigation + content header + filter panel + data table. On narrow widths, collapse the sidebar to a deliberate mobile navigation pattern, stack filters and forms, and prioritize essential data columns instead of compressing 8 columns into 375px.
- **Color:** clear primary action, neutral surface hierarchy, minimal semantic status colors. Use color for selection/link/state, not decoration. Inputs need persistent boundaries; table rows show hover and selection clearly.
- **Elevation:** surfaces remain mostly flat with subtle shadow on modals, dropdowns, popovers, and notifications. Elevation clarifies what floats above the page. Avoid a shadow on every control.
- **Motion:** short functional transitions for hover, focus, modal/drawer, and feedback; about 150–220ms in this web interpretation. Ant's real motion configuration can be tailored to brand and accessibility. Don't animate a row out of sight before confirmation; allow reduced motion.

## Controls and states

- Primary button (filled) for create/save, outlined/default for cancel or secondary, text link for tertiary. Destructive action uses danger color only when relevant and confirms when irreversible.
- Forms: visible labels, explicit required markers, helper text, immediate validation on submit or appropriate blur, clear error attachment via `aria-describedby`, disabled state during submission. Don't substitute placeholder text for labels.
- Tables: clear header row, appropriate alignment, sortable/filterable controls with discernible state. Rows should select and drive a detail view. Empty and filtered-empty states differ, with a meaningful next step.
- Search field filters results live or on submit and exposes clear state to assistive tech. Preserve state on reload? For real apps, persistence should be deliberate; the specimen can be local/session-only and reset on reload.

## Anti-pattern checklist

- Default blue swatches on a generic dashboard; 24-column grids used on a phone; dense tables with tiny type and no adaptable columns; everything a modal; shadow on every card; unlabelled inputs; arbitrary colors making status unreadable; claiming this is the official `antd` package.

## Acceptance checks

Can someone scan the data, narrow results, select a record, and act without uncertainty? Does every form control have an accessible label and visible focus? At narrow width, are secondary columns deferred while essential row identity stays visible? Is there an explicit empty/loading/error state instead of a misleading blank table?
