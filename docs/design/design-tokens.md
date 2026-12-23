---
id: SPEC-DS-TOKENS
title: Design Tokens
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Design Tokens

Working canonical specification; EB-001 pending. Based on the approved consolidation register, B01–B04 working specifications and available Stage 08 decision context. MUST denotes an approved obligation; candidate details are not binding. No implementation authorization.

## Semantic contract
Theme switching MUST occur through semantic tokens rather than per-feature color overrides. Default light; dark is explicit; no system theme. Preferences follow account/mode isolation rules. Both themes MUST cover all interactive states and preserve contrast.
| Token family (logical names, not final CSS identifiers) | Purpose |
|---|---|
| background, surface, text, muted, border | Page, panels, readable text and boundaries |
| primary, danger, success, warning, focus | Actions, feedback and visible focus |
| typography | Inter, Cyrillic support, hierarchy and readable line height |
| spacing, radii, shadows | Consistent layout and elevation |
| breakpoints, motion | Responsive behavior and reduced-motion support |
Use Indigo for primary emphasis and Slate for neutral direction; semantic status must also have text or icon meaning. PDF remains light independently of UI theme. No arbitrary feature hex values. Chart series may use dedicated semantic tokens; avoid color-only distinctions.
## Open design detail
Exact palette values, contrast pairs, type scale, spacing steps, radii, shadows, motion durations and CSS variable spellings require historical reconciliation or visual approval. Do not infer them from a palette name. Sidebar desktop threshold is 1024 CSS px; other layout thresholds are pending exact reconciliation. Test viewports are not automatically breakpoints.
## Verification
Storybook theme examples, contrast checks for foreground/background and focus, long Russian strings, zoom, reduced motion and theme switching without reload. See [responsive design](responsive-design.md) and [visual references](visual-references.md).
