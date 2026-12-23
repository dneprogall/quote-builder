---
id: SPEC-INT-SUPABASE
title: Supabase Adapter
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Supabase Adapter

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Responsibilities
Implement production repository ports using approved Supabase client configuration, generated types, boundary validation and explicit mappers. SDK access remains infrastructure-only. No custom backend or service-role key in browser. RLS and grants enforce ownership independently of UI. Use atomic RPC for quote aggregate writes; do not split into independent client requests.

## Environment safety
Maximum one hosted project, $0 budget. Local Docker Supabase for development and real integration tests. Explicit target validation before reset/migration/test; unknown target blocks. No hosted fallback. Preview has no production auth/config. Hosted access requires separate authorization. Public client URL/key are not private service credentials; never expose privileged secrets.

## Failure and verification
Normalize provider failures; preserve draft on conflict and do not blindly retry writes. Validate actual saved revision and exact decimal transport. VAL-001/SPK-01 free eligibility, SPK-06 local CI and SPK-08 decimal transport remain pending. Run shared contracts and real A/B/anon tests, inspect grants, test rollback and concurrent writes. See [schema](../data/database-schema.md), [functions](../data/database-functions.md), [mapping](../data/data-mapping.md).
