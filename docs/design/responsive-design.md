---
id: SPEC-UX-RESPONSIVE
title: Responsive Design
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Responsive Design

Working canonical specification; EB-001 pending. Based on the approved consolidation register, B01–B04 working specifications and available Stage 08 decision context. MUST denotes an approved obligation; candidate details are not binding. No implementation authorization.

## Layout contract
Desktop sidebar at 1024 CSS px and above; below this threshold provide accessible compact navigation. Exact compact navigation pattern and intermediate breakpoints require historical reconciliation. Mobile lists use cards rather than forcing desktop tables into the viewport. Client create/edit dialogs become fullscreen on mobile. Quote editor stacks fields and line items on narrow screens; totals and actions remain reachable without horizontal page scrolling. Desktop may use multi-column composition; exact proportions depend on approved visual references.
Preserve all essential data, actions, filters, pagination and validation across layouts. No hover-only or drag-only action. Support touch and keyboard. Long Russian labels and monetary values must wrap or otherwise remain accessible without hiding meaning. Preview may use a contained document viewport; application controls remain responsive. Do not shrink text to fit a desktop layout.
## Verification matrix
Check 320, 375, 430, 768, 1024 and 1440 CSS px. These are verification widths, not six mandatory breakpoints. Test light/dark and EN/RU combinations risk-based; include long content, zoom/reflow, touch reorder, mobile dialog, navigation and editor save/export. Use real-device spot checks before release. Record viewport, browser, locale, theme, scenario and evidence. See [accessibility](accessibility.md).
