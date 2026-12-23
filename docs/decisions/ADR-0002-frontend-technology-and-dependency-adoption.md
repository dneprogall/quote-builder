---
id: ADR-0002
title: Frontend technology and dependency adoption
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0002 — Frontend technology and dependency adoption

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Reproducible toolchain; compatibility and licensing must be verified before adoption.

## Decision
React, strict TypeScript, Vite and pnpm are the selected direction; Node 26 LTS preferred with conditional Node 24 fallback. Exact versions remain gated.

## Alternatives
Unpinned dependencies; alternative runtime or framework. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Reproducible toolchain; compatibility and licensing must be verified before adoption. No technical validation is claimed.

## Verification requirements
VAL-005; SPK-04/05; frozen install, build and test. Result: Not Run.

## Reconsideration triggers
Compatibility, security or licensing failure. Follow change control; do not silently substitute.

## Related specifications
- [architecture/dependency-compatibility.md](../architecture/dependency-compatibility.md)
