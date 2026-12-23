---
id: ADR-0021
title: Performance budgets and lazy loading
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0021 — Performance budgets and lazy loading

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Requires reference methodology and actual measurements.

## Decision
Apply approved bundle and operation budgets, lazy PDF/chart loading and optimized landing assets; CWV field targets distinct from lab checks.

## Alternatives
Eager heavy dependencies; claim field performance from lab only. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Requires reference methodology and actual measurements. No technical validation is claimed.

## Verification requirements
VAL-012; build size and reproducible operation measurements. Result: Not Run.

## Reconsideration triggers
Budget breach or invalid methodology. Follow change control; do not silently substitute.

## Related specifications
- [architecture/performance.md](../architecture/performance.md)
