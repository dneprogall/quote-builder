---
id: SPEC-DOM-USECASES
title: Application Use Cases
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Application Use Cases

EB-001 pending. Working canonical wording of approved decisions; not implementation authorization. Sources: approved consolidation register, W2-B01/B02 and available Stage 05–06, 09, 12 decision context. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Contract conventions
Use cases orchestrate pure domain validation/calculation and repository ports. They MUST NOT depend on concrete SDKs or React. Runtime composition supplies production or demo adapters. The table defines behavioral contracts, not frozen function names or DTOs. Owner/session context comes from trusted runtime; do not accept arbitrary owner identity as authorization. Errors follow [error handling](../architecture/error-handling.md).

| Use case | Input / precondition | Successful outcome | Failure / side effects |
|---|---|---|---|
| Register / sign in | Valid credentials; signup limitation warning | Auth session or documented auth outcome | Safe localized errors; no fabricated session |
| Restore / sign out | Runtime session | Resolved session / cleared private runtime | Fail closed; no late private cache restoration |
| Change password | Authenticated; VAL-006 approved mechanism | Confirmed credential change | No insecure fallback |
| Read / update profile | Owner; validated fields; expectedVersion for update | Profile / updated revision | Conflict retains draft; invalidate affected defaults/document/dashboard |
| List / read clients | Owner, validated URL filters/sort/page or ID | Page / owned record | Safe not-found; eligible read retry only |
| Create / update client | Validated fields; version for update | Saved client revision | Retain input; inline caller selects saved ID only |
| Delete client | Owner, confirmation bound to ID and expectedVersion, no referencing quotes | Confirmed deletion | FK restriction, unavailable or conflict requiring fresh confirmation under [CR-0012](../governance/CR-0012.md) |
| List related quotes | Owned client ID | Owner-scoped results | No cross-owner disclosure |
| List / read quotes | Owner, validated filters/sort/page or ID | Page / saved aggregate | Total sort only single currency |
| Create quote | Valid snapshot, owned client, 1–50 items | Atomic saved aggregate and allocated/validated number | Rollback all on failure |
| Update quote | Valid snapshot and expectedVersion | Atomic updated aggregate, incremented version | Conflict retains draft; no blind retry |
| Duplicate quote | Owned saved quote | New Draft, new ID/number, device-local date captured once on initiating duplication under [CR-0022](../governance/CR-0022.md), no expiry, fresh item IDs and recalculated totals per [CR-0003](../governance/CR-0003.md) | Atomic creation without source mutation |
| Change status | Owned quote, supported status, displayed expectedVersion | Increment version once on change. Same status at matching version returns unchanged quote | Reject stale requests even for same status. No email/payment automation |
| Delete quote | Owner, confirmation bound to ID and expectedVersion | Confirmed deletion with items | No partial deletion. Renew confirmation after conflict under [CR-0012](../governance/CR-0012.md) |
| Calculate draft | Valid financial inputs | Exact derived totals | Validation errors; no persistence |
| Build document | Saved quote, live client/business, document locale | Provider-neutral document model | Ineligible business blocks export only |
| Export PDF | Eligible saved document model | Generated file | Localized error; no persistence rollback |
| Read dashboard | Owner, [UTC period](../governance/CR-0007.md) defaulting to 30 days, shared reference time | Independent counts, charts, recent five and monetary results for the same interval | Preserve unaffected sections |
| Read FX | Supported pair(s), public cache/provider | Exact rate representation for approximate projection | Stale fallback or unavailable; no partial total |
| Reset demo | Demo runtime, current explicit confirmation | Isolated seed restored and old writes rejected | Preserve private data, preferences and FX. On failure preserve initiating draft under [CR-0025](../governance/CR-0025.md). No hosted fallback |

## Save orchestration
Validate immutable submitted snapshot, calculate totals, invoke atomic repository mutation, await confirmed saved revision, invalidate affected read models and report success. Preserve edits made after snapshot submission. Failed validation makes no mutation call. Failed persistence does not mark draft clean. No automatic non-idempotent write retry. Unknown commit outcome requires explicit recovery, not assumed success. Exact conflict recovery UX and delete/status version signatures belong to downstream contracts.

## Save & Export orchestration
Lock relevant workflow; if dirty validate and await save; if clean use saved revision. Build document from confirmed saved quote and live client/business, then export. On failed save stop; on PDF failure retain successful save. Never export unsaved draft as saved. See [PDF](../product/features/pdf-export.md).

## Read model consistency
Use mode-specific QueryClient; invalidate after confirmed mutations according to [state management](../architecture/state-management.md). Client/profile changes affect live document data. Quote mutations affect lists/details, related client quotes and dashboard. Logout/account switch clears private state and rejects late responses. Demo reset invalidates only demo data.

## Verification
Shared repository behavioral contracts for production/demo, real local DB tests for RLS/atomicity/concurrency, unit tests for orchestration and validation, integration tests for save snapshot and export failure behavior. M03 auth/profile, M04 clients, M05 finance/persistence, M06 quote workflows, M07 PDF, M08 dashboard/FX, M09 demo integration. Exact DTOs, error codes, RPC signatures and provider mappings are W2-B04 deliverables; no speculative API implementation here.
