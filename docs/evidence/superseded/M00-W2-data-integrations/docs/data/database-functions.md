---
id: SPEC-DB-FUNCTIONS
title: Database Functions
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Database Functions

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. Atomic IDs and historical audit pending W3.

## Atomic save
The planned RPC `save_quote_with_items` owns the transaction boundary for quote header, items, totals and number allocation. Its exact SQL signature and return DTO are not frozen. Derive caller identity from authenticated context; reject missing identity. Validate owned client, supported values, raw numeric scale/ranges, 1–50 items, unique stable item IDs and valid ordering before committing. For update, compare expectedVersion atomically with persisted version and increment on success. Reject stale writes; do not overwrite. Allocate automatic numbers owner-scoped under concurrency; enforce unique owner/number even for manually edited numbers. Return confirmed saved aggregate/revision. Any failure rolls back all changes in the operation.

The frontend domain engine is authoritative for financial calculation; database validates structural and ownership constraints and numeric bounds, not a second independent calculation engine. This is a documented trust limitation, not permission to bypass structural checks.

## Other operations
Duplicate creates a new aggregate atomically with new identity/number, Draft, today and no expiry; exact copied fields remain open. Status and deletion require ownership and concurrency protection; exact signatures pending. Client deletion relies on FK restriction under races. Profile initialization must be safe for repeated session restoration; exact mechanism pending. Dashboard uses owner-scoped server aggregates, independent sections and UTC createdAt period. Return monetary groups by currency for application FX projection; exact grouping/query signatures require review, and sixth KPI remains W2-OI-01.

## Privilege boundary
Prefer caller-scoped execution where feasible; any elevated function requires explicit security review, fixed safe search path, qualified references, restricted EXECUTE grants and explicit caller ownership checks. No service-role key in browser. Deny unauthorized direct writes that bypass aggregate invariants. Do not expose cross-owner existence through errors.

## Verification
Test successful create/update, stale concurrent updates, concurrent number allocation, invalid child/client ownership, malformed raw decimals, duplicate positions, rollback after a late failure, direct write denial and anonymous calls using real local DB. Verify no partial records and no false success. Exact transaction implementation and privilege strategy are open until reviewed in M05.
