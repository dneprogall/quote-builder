---
id: ADR-0001
title: Feature-first clean boundaries
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0001 — Feature-first clean boundaries

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Keeps domain independent and adapters replaceable; requires import checks and explicit mapping.

## Decision
Use feature-first modules with pure domain, application ports, presentation and infrastructure boundaries; explicit composition and public feature entry points.

## Alternatives
Layer-first organization; unrestricted feature imports; generic DI/CRUD framework. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Keeps domain independent and adapters replaceable; requires import checks and explicit mapping. No technical validation is claimed.

## Verification requirements
M01 positive and negative import fixtures; inspect SDK leakage and cycles. Result: Not Run.

## Reconsideration triggers
Boundary cannot support an approved use case. Follow change control; do not silently substitute.

## Related specifications
- [architecture/application-architecture.md](../architecture/application-architecture.md)
