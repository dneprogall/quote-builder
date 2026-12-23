---
id: ADR-0016
title: Zero-cost infrastructure
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0016 — Zero-cost infrastructure

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Limits operational capacity; no automatic upgrade.

## Decision
Strict $0; max one hosted Supabase project; Cloudflare Pages Free static SPA and GitHub Free public repo; local Docker permitted.

## Alternatives
Paid hosting/SMTP; second hosted project; custom server. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Limits operational capacity; no automatic upgrade. No technical validation is claimed.

## Verification requirements
[W4 evidence](../evidence/M00-W4-eligibility-review.md) covers VAL-001 and VAL-002 published terms and VAL-003 sandbox controls. Recheck at actual adoption. SPK-06 remains Not Run.

## Reconsideration triggers
Free eligibility or mandatory controls fail. Follow change control; do not silently substitute.

## Related specifications
- [deployment/infrastructure.md](../deployment/infrastructure.md)
