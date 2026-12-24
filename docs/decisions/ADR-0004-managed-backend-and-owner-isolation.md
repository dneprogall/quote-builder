---
id: ADR-0004
title: Managed backend and owner isolation
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0004 — Managed backend and owner isolation

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Reduces infrastructure scope; database policies are security-critical.

## Decision
Use Supabase Auth/Postgres with owner-scoped RLS, grants and ownership constraints; no custom backend or browser service-role key.

## Alternatives
Custom API; client-only authorization. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Reduces infrastructure scope; database policies are security-critical. No technical validation is claimed.

## Verification requirements
VAL-001 has [documentary evidence](../evidence/M00-W4-eligibility-review.md). Real local A/B/anonymous RLS and cross-owner tests remain Not Run.

## Reconsideration triggers
Provider eligibility or isolation failure. Follow change control; do not silently substitute.

## Related specifications
- [data/database-schema.md](../data/database-schema.md)
- [architecture/security.md](../architecture/security.md)
