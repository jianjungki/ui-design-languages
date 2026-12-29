---
name: ui-design-languages
description: Choose and apply Apple HIG, Material 3, Fluent 2, Carbon, Atlassian Design, or Ant Design to a product interface. Use for style selection, UI redesigns, design tokens, or critique in one of these six languages; does not cover brand identity or backend architecture.
metadata:
  short-description: Apply six major UI design languages with fidelity
---

# UI Design Languages

Turn a brief into an interface with a recognizable, internally consistent design language. Treat the six systems as different answers to the same questions about hierarchy, density, geometry, color, and motion.

Read [references/routing.md](references/routing.md) when choosing a language or combining more than one. Then read only the selected language's reference and [references/verification.md](references/verification.md).

## Set the direction

Infer what the product is, who uses it, the primary task, and the host platform from the request and existing code. Ask only about a missing choice that would change the result. If the user names a language, use it. If they give no visual preference, select the closest fit, state the choice and one alternative in a sentence, and proceed.

Use one language as the dominant system. A hybrid needs a stated reason and an owner for each concern: for example, Carbon for data tables inside an Atlassian-style collaboration shell. Do not average two systems' radii, colors, or spacing scales. An explicit request for a different language overrides its fit score.

These references are design guidance, not official implementations or endorsements. Prefer the target platform's native components and public packages in production. When asked for a platform-specific control, use that platform's real material or component API; do not ship a CSS imitation as a native control.

## Build the interface

1. **Name the job and the signature.** Write one sentence describing the intended feel and the user's main job. Pick two or three traits that should be visible in the first viewport. Use the selected reference to decide what to remove as well as what to add.
2. **Set tokens before components.** Start from `assets/tokens/<language>.css` when CSS is appropriate. Keep semantic names (`surface`, `accent`, `border`, `focus`) backed by primitive values. Use the reference's official spacing guidance where available and label project-specific values as adaptations.
3. **Compose in the language's grain.** Apple: hierarchy through content and floating chrome. Material 3: role-based tonal surfaces and shape rhythm. Fluent 2: layered surfaces and crisp hierarchy for desktop work. Carbon: a strict grid and compact information for decisions. Atlassian: navigation, work objects, and readable status. Ant Design: predictable forms, tables, filters, and feedback. Avoid a universal card grid; choose the structure from the job.
4. **Design all interaction states.** Include hover, keyboard focus, pressed, selected, disabled, loading, empty, and error states where relevant. Prefer native semantics first. Use real buttons, labels, inputs, tables, and landmarks; a `div` with a click handler is not a control. Make custom interactions keyboard-operable.
5. **Make density and materials adaptive.** Support reflow, 200% text enlargement and zoom, long translations, and at least the project's declared phone and desktop targets. On small screens, hide or collapse navigation before squeezing the work area. For translucent surfaces, provide an opaque fallback, a solid text backdrop where needed, and high-contrast tokens. Never rely on glass, color, or motion alone.
6. **Use a coherent motion vocabulary.** Motion should explain state or continuity. Follow the selected reference's timing and easing. Gate nonessential animation behind `prefers-reduced-motion`; never delay access to content while waiting for an entrance animation.

## Apply the right depth

- **Implementing a screen:** build the real task flow, not a gallery of detached components. Include realistic content and working primary interactions. Validate the result in a browser when the environment allows it.
- **Reviewing or restyling existing UI:** preserve behavior, content, information architecture, and the user's brand unless they authorize a change. Restyle tokens and component states first. Do not make the task harder to make the style more obvious.
- **Writing a direction or critique:** describe concrete changes using the vocabulary of the named system. Identify the visual cause of a weakness and prescribe an adjustment. Do not merely attach an adjective like “premium” or “Apple-like.”
- **Producing only a spec:** use tokens and state rules instead of a mockup when the user asked for implementation guidance. Do not fabricate official values, approval, or research.

## Quality gate

Read [references/verification.md](references/verification.md). Confirm the chosen language would be identifiable without its logo, no competing language leaked in by accident, the focal task is reachable, all visible text meets contrast requirements, focus is visible, and responsive layouts do not clip content. Run `scripts/check_contrast.py` on token pairs when using custom colors. Report what you verified and what remains untested; never claim visual inspection you did not perform.

## Repository map

- Deep guides: [Apple HIG](references/languages/apple-hig.md), [Material 3](references/languages/material-3.md), [Fluent 2](references/languages/fluent-2.md), [Carbon](references/languages/carbon.md), [Atlassian](references/languages/atlassian.md), and [Ant Design](references/languages/ant-design.md). Each includes official anchors, an original token rationale, controls, anti-patterns, and acceptance checks.
- `assets/tokens/`: original CSS starter tokens, not official packages.
- `site/`: the visual field guide and six interactive, original specimen apps. Open `site/index.html` or run `python scripts/serve.py`.
- `scripts/`: static validation, contrast checking, and local preview.
- `tests/`: invariant tests for catalog coverage, token scope, links, and the specimen app.
- `docs/previews/`: screenshots captured from the running site.
- [references/sources.md](references/sources.md): primary sources and how each was used.
