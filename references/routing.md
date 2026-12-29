# Choosing a design language

Use fit as a starting hypothesis, then visit the product's primary task. A preference, brand obligation, or platform constraint outranks these heuristics.

| Language | Choose it when | Strongest for | Avoid forcing it when |
| --- | --- | --- | --- |
| Apple HIG | The product should feel native to Apple platforms, or the brief asks for calm, tactile content with floating chrome | Photos, reading, personal collections, spatial and creative tools on iOS, iPadOS, macOS | You need a high-density cross-platform admin console or cannot use Apple's platform materials |
| Material 3 | You want a systematic, expressive product system with role-based color, tonal containers, and varied component shapes | Android and cross-platform consumer apps, personal productivity, finance, health, learning | The brand depends on ultra-dense desktop tables or hard-zero geometry |
| Fluent 2 | Desktop work should feel precise but humane: layered surfaces, subtle acrylic, quiet strokes, strong hierarchy | Windows-first productivity, communication, creative workspaces, file and document tools | The product should feel playful-first, or translucency would reduce readability of data |
| Carbon | Complex operational data needs fast scan paths, compact rows, firm alignment, and disciplined color | Observability, infrastructure, finance operations, enterprise consoles, data operations | The primary experience is warm social collaboration or expressive consumer content |
| Atlassian Design | People coordinate work through boards, lists, queues, side navigation, ownership, and status | Project management, issue tracking, service queues, collaboration and work planning | The main job is analytical reporting with very wide tables or an immersive visual experience |
| Ant Design | A SaaS or back-office tool needs well-understood form, table, filter, modal, and feedback conventions | Admin consoles, CRM, ERP, internal tools, CRUD workflows | You want the interface itself to feel unusual or strongly editorial; Ant can become generic if applied as a default skin |

## Selection passes

1. **Platform and feel.** Native Apple or Windows context suggests HIG or Fluent 2. A palette or “more expressive” request with no platform anchor suggests Material 3. A “serious, dense, precise” request suggests Carbon.
2. **Task shape.** Work objects in stages favor Atlassian. Records with search, forms, and bulk operations favor Ant Design. Visual content or collections favor HIG. File and document work favors Fluent 2.
3. **Evidence.** If two still fit, choose the one whose density and interaction model serve the most frequent task. Explain the tradeoff briefly. Do not switch mid-screen to show range.

## Useful hybrids

State one primary language and isolate the secondary contribution. The primary system owns spacing, type, color behavior, radius, and motion.

| Brief | Primary | Borrow narrowly | Guardrail |
| --- | --- | --- | --- |
| Calm Apple-like project tracker | Apple HIG | Atlassian's work-item vocabulary: owner, stage, clear status | Keep HIG geometry and color. Do not add Jira-like chrome or dense issue fields. |
| Windows productivity console with complex tables | Fluent 2 | Carbon's compact table grid and numeric alignment | Keep Fluent surfaces, type, and controls outside the table. |
| Android team planning app | Material 3 | Atlassian's board semantics and assignment model | Use Material's navigation, shape, and color roles, not Atlassian's visual skin. |
| Beautiful admin workbench | Ant Design | Material 3's tonal role model as inspiration only | Start with Ant's component contracts. Do not mix pill inputs into an Ant information-dense form. |
| macOS observability app | Apple HIG | Carbon's chart and tabular data discipline | Keep HIG chrome, materials, and type. Test translucent surfaces against dense charts. |

If a hybrid starts producing exceptions in every token, revert to one language. “Apple glass but with Fluent spacing and Carbon corners and Ant colors” is a collage, not a direction.

## Translate the brief into traits

| User says | Likely lead | What to change first |
| --- | --- | --- |
| “Premium, calm, don't make me think” | Apple HIG | Reduce competing containers, establish one clear focal object, separate content from floating controls |
| “Friendly, colorful, modern, expressive” | Material 3 | Replace flat accent-on-white repetition with purposeful color roles and a small shape scale |
| “Polished Windows desktop app, productive” | Fluent 2 | Tighten hierarchy, use a stable navigation rail, quiet strokes, and a controlled type ramp |
| “Professional, data-heavy, no fluff” | Carbon | Increase information resolution, set a strict grid, use square operational controls, reserve color for meaning |
| “Make collaboration feel lighter” | Atlassian | Make navigation, ownership, and status unmistakable without boxing every item |
| “SaaS admin that's quick to build and familiar” | Ant Design | Favor a clear filter → table → detail loop and consistent component feedback |

Use judgement: a food-delivery dashboard is not automatically Carbon because it has a chart. Decide from the user's recurring task and desired feel.
