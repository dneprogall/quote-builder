---
id: ADR-0013
title: Localization and accessible responsive UI
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0013 — Localization and accessible responsive UI

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Broader usability; manual and automated verification required.

## Decision
EN/RU localization, WCAG 2.2 AA, responsive layouts and accessible alternatives to drag interactions.

## Alternatives
Desktop-only layout; mouse-only interactions; untranslated UI. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Broader usability; manual and automated verification required. No technical validation is claimed.

## Verification requirements
Six viewport checks, keyboard, contrast, reflow and language checks. Result: Not Run.

## Reconsideration triggers
Accessibility or localization contract failure. Follow change control; do not silently substitute.

## Related specifications
- [design/accessibility.md](../design/accessibility.md)
- [design/responsive-design.md](../design/responsive-design.md)
- [product/features/internationalization.md](../product/features/internationalization.md)
