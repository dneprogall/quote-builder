---
id: ADR-0022
title: Documentation authority and controlled change
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0022 — Documentation authority and controlled change

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Preserves traceability; historical audit and EB acceptance remain pending.

## Decision
Use L0–L5 authority, scoped stop on active conflict, stable IDs and owner approval for normative/critical changes. Baseline acceptance separate from drafts.

## Alternatives
Code or tests redefine requirements; silent conflict resolution. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Preserves traceability; historical audit and EB acceptance remain pending. No technical validation is claimed.

## Verification requirements
[W3 traceability and semantic review](../evidence/M00-W3-exit-review.md) completed. W8 baseline acceptance awaits the owner.

## Reconsideration triggers
Conflicting authority or unauthorized semantic change. Follow change control; do not silently substitute.

## Related specifications
- [governance/documentation-policy.md](../governance/documentation-policy.md)
- [governance/change-control.md](../governance/change-control.md)
