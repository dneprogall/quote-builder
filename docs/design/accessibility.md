---
id: SPEC-A11Y
title: Accessibility
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Accessibility

Working canonical specification; EB-001 pending. Based on the approved consolidation register, B01–B04 working specifications and available Stage 08 decision context. MUST denotes an approved obligation; candidate details are not binding. No implementation authorization.

## Mandatory target
WCAG 2.2 AA for applicable web UI. Use native semantics through DS APIs, logical headings and landmarks, meaningful labels and instructions, keyboard operability, visible focus and focus not obscured. Normal text contrast at least 4.5:1, large text 3:1, applicable non-text UI contrast 3:1. Do not rely on color alone. Support reflow at 320 CSS px and text resize to 200% subject to applicable WCAG exceptions. Pointer targets meet applicable 24 CSS px minimum or permitted exceptions; prefer comfortable touch targets. Respect reduced motion.
## Interaction requirements
Dialogs manage focus and accessible names; errors associate with fields and are announced appropriately. Toasts use suitable live regions; do not interrupt unnecessarily. Reorder has keyboard and non-drag alternatives; announce position changes. Charts provide equivalent accessible values/summary. Tables expose headers and sort state; mobile cards preserve labels. Icon-only actions have localized names. Authentication supports password managers and paste; no unnecessary cognitive challenge. Language metadata follows EN/RU selection. Avoid inaccessible custom controls.
## Evidence
Automated axe/jest-axe and Storybook checks supplement, not replace, manual keyboard, focus, screen-reader spot checks, contrast, zoom/reflow and touch checks. Verify risk-based theme/locale combinations and critical browser journeys. Record actual findings and remediation; mandatory violations block affected acceptance. No blanket exclusions or snapshot-only proof. PDF selectable Cyrillic and document parity are separate artifact checks, not a claim of PDF/UA certification.
