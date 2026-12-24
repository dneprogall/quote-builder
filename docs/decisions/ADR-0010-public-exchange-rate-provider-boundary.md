---
id: ADR-0010
title: Public exchange rate provider boundary
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0010 — Public exchange rate provider boundary

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Approximate display only; outage and stale data must be visible.

## Decision
Frankfurter v2 candidate behind provider interface; public 24h cache and last-success fallback; no partial totals or persisted conversions.

## Alternatives
Persist converted quotes; send customer data; assume missing pair coverage. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Approximate display only; outage and stale data must be visible. No technical validation is claimed.

## Verification requirements
VAL-004/SPK-09 all 90 directed pairs, cache and outage tests. Result: Not Run.

## Reconsideration triggers
Coverage, terms or browser access failure. Follow change control; do not silently substitute.

## Related specifications
- [integrations/exchange-rate-provider.md](../integrations/exchange-rate-provider.md)
