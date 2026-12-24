---
id: ADR-0003
title: State ownership and pessimistic writes
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0003 — State ownership and pessimistic writes

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Avoids divergent sources of truth; requires explicit invalidation and pending states.

## Decision
TanStack Query owns persisted state, React Hook Form owns drafts, URL owns list parameters, pure functions derive totals; Zustand only for justified shared UI state. Confirm writes before success.

## Alternatives
Single global store; duplicated query state; optimistic writes. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Avoids divergent sources of truth; requires explicit invalidation and pending states. No technical validation is claimed.

## Verification requirements
Query invalidation, races, URL restoration and failed write tests. Result: Not Run.

## Reconsideration triggers
State ownership cannot meet an approved workflow. Follow change control; do not silently substitute.

## Related specifications
- [architecture/state-management.md](../architecture/state-management.md)
