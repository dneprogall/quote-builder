---
id: ADR-0005
title: Atomic quote persistence and concurrency
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0005 — Atomic quote persistence and concurrency

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Prevents partial aggregates and silent overwrite; SQL signature and privilege strategy remain open.

## Decision
Save quote aggregate atomically through RPC; enforce expectedVersion, owner-scoped unique numbers and rollback.

## Alternatives
Independent table writes; last-write-wins; gapless numbering guarantee. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Prevents partial aggregates and silent overwrite; SQL signature and privilege strategy remain open. No technical validation is claimed.

## Verification requirements
Real local rollback, stale version, concurrent numbering and direct write denial. Result: Not Run.

## Reconsideration triggers
Atomicity or concurrency cannot be demonstrated. Follow change control; do not silently substitute.

## Related specifications
- [data/database-functions.md](../data/database-functions.md)
