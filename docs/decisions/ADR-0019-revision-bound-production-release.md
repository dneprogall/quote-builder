---
id: ADR-0019
title: Revision-bound production release
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0019 — Revision-bound production release

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Controlled release; metadata strategy remains open.

## Decision
Owner authorizes exact main revision; build, applicable backup, migration, DB verification, frontend deployment, smoke, record and stable tag.

## Alternatives
Automatic deployment on merge; cross-revision artifact reuse. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Controlled release; metadata strategy remains open. No technical validation is claimed.

## Verification requirements
VAL-010; release gate and production smoke evidence. Result: Not Run.

## Reconsideration triggers
Failed smoke or revision mismatch. Follow change control; do not silently substitute.

## Related specifications
- [deployment/release-process.md](../deployment/release-process.md)
