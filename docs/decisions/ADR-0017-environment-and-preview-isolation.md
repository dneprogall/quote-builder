---
id: ADR-0017
title: Environment and preview isolation
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0017 — Environment and preview isolation

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Prevents unintended private data access; environment checks required.

## Decision
Local isolated test database; preview demo-only without hosted private backend; fail closed on unknown targets.

## Alternatives
Hosted test fallback; production-connected preview. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Prevents unintended private data access; environment checks required. No technical validation is claimed.

## Verification requirements
VAL-007/008; local target and preview network checks. Result: Not Run.

## Reconsideration triggers
Target ambiguity or preview isolation failure. Follow change control; do not silently substitute.

## Related specifications
- [deployment/environment-configuration.md](../deployment/environment-configuration.md)
- [architecture/configuration.md](../architecture/configuration.md)
