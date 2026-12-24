---
id: SPEC-DB-FUNCTIONS
title: Database Functions
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Database Functions

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Atomic save
The planned RPC `save_quote_with_items` owns the transaction boundary for quote header, items, totals and number allocation. Its exact SQL signature and return DTO are not frozen. Derive caller identity from authenticated context; reject missing identity. Validate owned client, supported values, raw numeric scale/ranges, 1–50 items, unique stable item IDs, nonblank descriptions of at most 500 characters and positions covering 1 through the item count exactly once before committing ([CR-0002](../governance/CR-0002.md)). For update, compare expectedVersion atomically with persisted version and increment on success. Reject stale writes; do not overwrite. Enforce owner-scoped case-insensitive uniqueness under [CR-0019](../governance/CR-0019.md) for all writes including concurrent manual edits. Skip occupied automatic candidates within the transaction. Advance the counter only on committed automatic creation or duplication. Reconcile unknown outcomes before retry. Return confirmed saved aggregate/revision. Any failure rolls back all changes in the operation.

The frontend domain engine is authoritative for financial calculation; database validates structural and ownership constraints and numeric bounds, not a second independent calculation engine. This is a documented trust limitation, not permission to bypass structural checks.

## Other operations
Duplicate creates a new aggregate atomically from an owned saved quote under [CR-0003](../governance/CR-0003.md). Use a new identity and number, Draft, the validated calendar date captured on the initiating device at duplication start and no expiry. Preserve that date through commit even across midnight under [CR-0022](../governance/CR-0022.md). Keep record timestamps independent. Each copied item has a new UUID and references the new parent. Initialize timestamps and version as for creation. Preserve the source. For status changes and both deletions, atomically enforce ownership and expectedVersion under [CR-0012](../governance/CR-0012.md). Reject stale versions before testing for an unchanged status. Matching same-status requests return the record without modifying timestamps or version. Actual changes update only status and revision metadata, incrementing the shared quote version once. Delete quote and items together. Exact signatures remain pending. Client deletion relies on FK restriction under races. Profile initialization must be safe for repeated session restoration; exact mechanism pending. Dashboard uses owner-scoped server aggregates, independent sections and UTC createdAt period. Return exact monetary groups by source currency for application FX projection under [CR-0005](../governance/CR-0005.md) without intermediate conversion or rounding. For the [monthly quoted amount](../governance/CR-0006.md), filter by owner, selected UTC creation period and eligible status before grouping by UTC calendar month and original currency. The exact query signatures require review; Total Paid Amount uses Paid quote totals grouped by currency (W2-OI-01).

## Privilege boundary
Prefer caller-scoped execution where feasible; any elevated function requires explicit security review, fixed safe search path, qualified references, restricted EXECUTE grants and explicit caller ownership checks. No service-role key in browser. Deny unauthorized direct writes that bypass aggregate invariants. Do not expose cross-owner existence through errors.

## Verification
Test successful create/update, stale concurrent updates, concurrent number allocation, invalid child/client ownership, malformed raw decimals, duplicate positions, rollback after a late failure, direct write denial and anonymous calls using real local DB. Verify no partial records and no false success. Exact transaction implementation and privilege strategy are open until reviewed in M05.
