---
id: SPEC-DB-MAPPING
title: Data Mapping
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Data Mapping

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Boundary mapping
Generated Supabase types remain infrastructure-only. Validate incoming external data and map to domain values; map validated domain snapshots to transport DTOs. Never cast unchecked SDK results into domain types. Explicitly map IDs, owner context, optional fields, dates, timestamps, status, currency, ordered items and version. Reject malformed or unsupported records with normalized errors; do not silently coerce financial values.

## Decimal transport
Use exact decimal strings at domain/application boundaries and NUMERIC in PostgreSQL. Both adapters use [CR-0011](../governance/CR-0011.md) for validated editable financial values. Check submitted scale before removing trailing fractional zeros. Distinguish storage padding on lossless readback from user input. Never drop significant digits to fit field precision. JSON numeric decoding through JS Number can lose precision before mapping; converting a rounded Number to string does not recover it. SPK-08 must demonstrate a lossless read/write path, including RPC results and aggregate queries. Candidate text projection/transport is not an approved implementation. Validate raw scale before SQL narrowing casts. Preserve currency precision and exact magnitude; no parseFloat or binary floating arithmetic for money.

## Round-trip cases
Test USD/JPY/KWD, fractional quantity, percentage scale, maximum magnitude, trailing zeros, invalid scale, negative/out-of-range values and multi-item totals. Compare exact decimal values independently, not values derived by the production mapper. Verify database readback and RPC return, not only local serialization. Date-only values must not shift due to timezone conversion. Validate that positions are exactly 1 through N for N items, then sort by persisted position. Reject gaps, duplicates and invalid starts without silently renumbering stored data ([CR-0002](../governance/CR-0002.md)).

## Open contract details
Under [CR-0009](../governance/CR-0009.md), both modes map normalized empty optional business text to explicit `null` in complete records. Explicit clearing removes a prior value. Omission in a partial update leaves that field unchanged. Read null text as an empty control and omit its value in documents. For other types, null and omission rules remain open. Version representation, exact DTO field names, error codes and transport method require resolution before dependent implementation. See [financial calculations](../domain/financial-calculations.md) and [contracts](data-access-contracts.md).
