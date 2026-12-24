---
id: SPEC-INT-DEMO
title: Demo Adapter
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Demo Adapter

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Storage and parity
Implement shared repository behavior over isolated versioned localStorage; no Supabase dependency, writes or fallback. Seed fictional one business/account, eight clients, 24 quotes, 1–8 items, USD/EUR/GBP and relative dates. Permanent demo indicator and clear browser-local persistence/storage loss warning. No local migration requirement. Exact storage key/schema version names pending.

## Atomicity and concurrency
Treat quote aggregate as one logical mutation; validate full candidate state before persistence, report success only after storage succeeds. Preserve existing valid state on failed write where possible; do not claim transaction guarantees beyond verified storage behavior. Enforce ownership-equivalent isolation, the same number comparison, allocation and rollback rules as production under [CR-0019](../governance/CR-0019.md), FK restriction, version conflicts and the same [description and position rules](../governance/CR-0002.md) as production. Apply [CR-0012](../governance/CR-0012.md) to status changes and both deletions across tabs, including stale rejection before same-status handling. SPK-11 must validate Web Locks across tabs, including reset and unsupported environments; fail safely rather than silently permit lost updates. Exact locking/storage protocol pending.

## Reset and failures
Apply [CR-0025](../governance/CR-0025.md) across tabs. At reset verify the confirmed state is still current, including during corrupt storage recovery. A concurrent commit requires fresh confirmation. On success reject every old-dataset write, including creates and operations with repeated seed IDs and versions. Ignore late results. Explicit reset restores synthetic dataset, clears [demo search references](../governance/CR-0015.md), invalidates only demo caches across tabs, preserves the [shared public theme and language](../governance/CR-0018.md), public FX and production data. Demo reads and changes the same browser-local preferences as the landing and authentication screens, independently of the private profile. Handle corrupt/unsupported version and quota errors visibly; no silent destructive reset. No real customer data in seed. Preview is demo-only.

## Verification
Shared contract suite, reload persistence, concurrent writes/reset, corruption/quota, seed integrity, reset isolation and no production network calls. See [demo mode](../product/features/demo-mode.md).
