---
id: SPEC-DB-SCHEMA
title: Database Schema
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Database Schema

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Logical schema
Names below describe logical relations, not approved executable DDL. All private records are scoped to the authenticated owner. UUID identities are stable; timestamps and version tokens are persistence-managed.

| Relation | Columns / constraints |
|---|---|
| profiles | Auth user ID primary key; display name, business name/email/phone/address, default currency/tax, language/theme, version; account email is not an editable profile field. |
| clients | UUID primary key, owner ID, name/email required, company/phone/address optional, timestamps, version; unique owner/id pair for composite references. |
| quotes | UUID primary key, owner ID, client ID, number, title, status, issue/expiry, currency, discount kind/value, tax rate, notes, calculated totals, timestamps, version; unique owner/number ignoring case after outer trim while retaining entered case ([CR-0019](../governance/CR-0019.md)); composite owner/client FK with RESTRICT. |
| quote_items | UUID primary key, parent quote ID, position, description, quantity, unit price, percentage discount; parent FK CASCADE; unique position per quote. |
| quote_number_counters | Owner primary key, automatic allocation state unaffected by manual entries, rename or deletion; owner-scoped uniqueness, not gapless numbering. |

Field limits and optionality follow [business rules](../domain/business-rules.md). Currency/status/discount sets are closed. Dates use calendar-date semantics; timestamps support UTC filtering. Quote item count 1–50 is enforced at aggregate mutation boundary, not merely in UI. Under [CR-0002](../governance/CR-0002.md), enforce a nonblank description of at most 500 characters per item and a complete set of positions from 1 to the item count within each saved quote.

## Numeric storage
Quantity NUMERIC(9,3), price NUMERIC(18,3), percentage NUMERIC(5,2), totals NUMERIC(20,3) are the recorded planning targets. Validate raw scale before any narrowing cast; enforce currency-specific monetary precision and approved ranges. Do not assume NUMERIC declarations reject excessive fractional digits. Confirm maximum magnitude against the full [financial specification](../domain/financial-calculations.md) before migration approval. Persist exact values, not float approximations.

## Access matrix
| Relation | Authenticated owner | Other owner / anonymous |
|---|---|---|
| profiles | Read/update own; initialization through approved lifecycle | Denied |
| clients | Own CRUD subject to FK restriction | Denied |
| quotes/items | Own reads; writes only through authorized aggregate operations | Denied |
| counters | Internal allocation only | Denied |

Enable RLS and least-privilege grants in the same migration as relation creation. Child access derives from parent ownership. No ordinary mutation can reassign ownership. UI filters are not security. Exact policy SQL, auth initialization mechanism, grants and account deletion behavior require task-level review; account deletion is P1.

## Indexes and migrations
Support owner-scoped list/search/sort, related quotes, owner/number uniqueness and dashboard createdAt filtering. Choose concrete indexes using actual query plans; avoid speculative indexing. Local migrations are versioned and immutable once applied to shared environments; corrections are forward migrations. Generate database types from migrated local schema; never edit generated types to conceal drift. No hosted reset or migration without explicit authorization.

## Verification
Real local A/B/anon JWT tests: known foreign IDs, cross-owner client references, child access, direct write denial, counter access, FK restriction, cascade, raw precision, uniqueness and concurrent saves. Inspect grants and RLS independently. See [functions](database-functions.md).
