---
id: ADR-0007
title: Production and demo repository parity
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0007 — Production and demo repository parity

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Reusable workflows without mixing data; provider-specific guarantees still require separate tests.

## Decision
Share behavioral repository contracts with separate adapters and QueryClients; clear private state on logout/account switch.

## Alternatives
Separate business rules; shared private cache. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Reusable workflows without mixing data; provider-specific guarantees still require separate tests. No technical validation is claimed.

## Verification requirements
Shared contract suite; account switch, late response and reset isolation. Result: Not Run.

## Reconsideration triggers
Contract divergence or private data leak. Follow change control; do not silently substitute.

## Related specifications
- [data/data-access-contracts.md](../data/data-access-contracts.md)
- [architecture/state-management.md](../architecture/state-management.md)
