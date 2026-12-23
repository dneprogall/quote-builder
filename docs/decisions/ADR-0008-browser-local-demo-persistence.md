---
id: ADR-0008
title: Browser-local demo persistence
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0008 — Browser-local demo persistence

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
No hosted dependency; browser storage loss and quota limitations disclosed.

## Decision
Use isolated versioned localStorage with synthetic seed and explicit reset; Web Locks is a candidate, fail safely if concurrency cannot be guaranteed.

## Alternatives
Hosted demo records; silent reset; unprotected cross-tab writes. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
No hosted dependency; browser storage loss and quota limitations disclosed. No technical validation is claimed.

## Verification requirements
SPK-11; reload, corruption, quota, cross-tab and reset tests. Result: Not Run.

## Reconsideration triggers
Unsupported locking or storage behavior. Follow change control; do not silently substitute.

## Related specifications
- [integrations/demo-adapter.md](../integrations/demo-adapter.md)
