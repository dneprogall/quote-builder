---
id: ADR-0006
title: Exact decimal financial calculations
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0006 — Exact decimal financial calculations

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Quotes must produce deterministic totals across currencies. The owner confirmed [rounded gross](../domain/financial-calculations.md) as the line discount operand.

## Decision
Use exact decimal arithmetic and currency-specific HALF_UP rounding; frontend domain engine is calculation authority, database enforces structural constraints. NUMERIC persistence and lossless transport required.

## Alternatives
Binary floating point; duplicate independent database calculation engine. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
One calculation engine keeps rounding consistent. Database constraints alone cannot establish that a client computed totals correctly. Lossless transport still requires [SPK-08](../implementation/spikes/SPK-08.md) evidence.

## Verification requirements
SPK-08; independent approved goldens; finance branch coverage ≥95%. Result: Not Run.

## Reconsideration triggers
Precision loss, contradictory rounding evidence or unacceptable trust risk. Follow change control; do not silently substitute.

## Related specifications
- [domain/financial-calculations.md](../domain/financial-calculations.md)
- [data/data-mapping.md](../data/data-mapping.md)
