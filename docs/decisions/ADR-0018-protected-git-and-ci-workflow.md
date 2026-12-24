---
id: ADR-0018
title: Protected Git and CI workflow
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0018 — Protected Git and CI workflow

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Traceable revisions; actual Free controls require validation.

## Decision
GitHub Flow protected main, owner review, merge commits, pinned actions, least privilege and fail-closed aggregate gate.

## Alternatives
Direct main pushes; agent self-approval; skipped checks treated as success. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Traceable revisions; actual Free controls require validation. No technical validation is claimed.

## Verification requirements
VAL-003 passed for the [authorized sandbox](../evidence/M00-W4-github-controls.md). Production project PR controls, positive and negative CI checks and permission review remain Not Run.

## Reconsideration triggers
Mandatory control unavailable. Follow change control; do not silently substitute.

## Related specifications
- [deployment/ci-cd.md](../deployment/ci-cd.md)
