---
id: ADR-0012
title: Shared design system
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0012 — Shared design system

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Consistent UI; token values and exact component APIs remain open.

## Decision
Use shared semantic tokens and wrapped primitives, incremental delivery before feature use, light/dark themes.

## Alternatives
Page-local primitives; upfront unused component library. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Consistent UI; token values and exact component APIs remain open. No technical validation is claimed.

## Verification requirements
Storybook, component tests, visual approval VAL-011. Result: Not Run.

## Reconsideration triggers
Shared primitives cannot satisfy approved interaction. Follow change control; do not silently substitute.

## Related specifications
- [design/design-system.md](../design/design-system.md)
- [design/design-tokens.md](../design/design-tokens.md)
