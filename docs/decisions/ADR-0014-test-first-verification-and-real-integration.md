---
id: ADR-0014
title: Test-first verification and real integration
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0014 — Test-first verification and real integration

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Behavior evidence over metrics alone; progressive test infrastructure.

## Decision
Use meaningful test-first verification, independent financial goldens, risk-based coverage and mandatory real local database tests.

## Alternatives
Snapshot-only testing; mocked RLS; universal UI coverage target. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Behavior evidence over metrics alone; progressive test infrastructure. No technical validation is claimed.

## Verification requirements
RED evidence, coverage gates, real DB tests and final revision CI. Result: Not Run.

## Reconsideration triggers
Mandatory verification cannot run or detect failure. Follow change control; do not silently substitute.

## Related specifications
- [testing/testing-strategy.md](../testing/testing-strategy.md)
- [testing/test-coverage-matrix.md](../testing/test-coverage-matrix.md)
