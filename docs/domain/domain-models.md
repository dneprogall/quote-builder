---
id: SPEC-DOM-MODELS
title: Domain Models
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Domain Models

EB-001 pending. Working canonical wording of approved decisions; not implementation authorization. Sources: approved consolidation register, W2-B01/B02 and available Stage 05–06, 09, 12 decision context. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Boundaries
Domain models MUST be independent of React, SDKs, storage, generated database types and network access. Application ports expose domain values; adapters validate and map external records. The following names are conceptual, not frozen TypeScript or SQL signatures. See [architecture](../architecture/application-architecture.md).

## Entities
| Entity | Attributes and invariants |
|---|---|
| Profile | Auth user ID as owner identity; display name, business name/email/phone/address, default currency/tax, language/theme, version. Account email comes from auth and is read-only. |
| Client | UUID, owner ID, required name/email, optional company/phone/address, createdAt, updatedAt, version. |
| Quote | UUID, owner ID, client ID, unique owner-scoped quote number, optional title, status, issue/optional expiry date, currency, quote discount kind/value, tax rate, optional notes, ordered items, calculated totals, timestamps, version. |
| QuoteLineItem | UUID, parent quote ID, position, description, quantity, unit price, percentage discount. Parent ownership controls access. |
| Quote number counter | Owner-scoped automatic allocation state under [CR-0019](../governance/CR-0019.md). Only committed automatic allocations advance the counter. No gapless guarantee. Persistence responsibility, not UI state. |

Quote and its items form one atomic persistence boundary. Client and profile remain independent entities; document generation uses their live details rather than historical snapshots. Owner identity cannot be reassigned by an ordinary mutation. UUID and version representation at the transport boundary belongs to W2-B04.

## Value concepts
- Currency: closed set USD, EUR, GBP, CAD, AUD, CHF, TRY, AED, JPY, KWD; precision defined in [financial calculations](financial-calculations.md).
- Money: exact decimal amount plus currency context; no binary floating-point arithmetic or mixed-currency addition.
- Quantity: exact decimal, scale at most 3; percentage: exact decimal, scale at most 2.
- Discount: None, Percentage or Fixed; fixed amount in quote currency. Line discounts are percentage only.
- Quote status: Draft, Sent, Accepted, Rejected, Paid. No automated transitions or delivery.
- Issue and expiry are calendar dates preserved across time zones under [CR-0022](../governance/CR-0022.md). Independent createdAt/updatedAt timestamps never derive from the issue date. Dashboard period selection uses createdAt UTC.
- Version: optimistic concurrency token; successful updates increment atomically, stale updates fail.
- Draft: editable form data distinct from persisted entities; may temporarily contain invalid input. Only validated snapshots may reach mutation ports.
- Calculated totals: derived from validated financial inputs; persisted totals belong to the saved revision, never an independent editable source.

## Read models
Quote list/detail, related client quotes, dashboard aggregates, public FX rates and provider-neutral document model are projections, not additional mutable entities. The document model combines saved quote, live client/business and selected document language. Dashboard conversion is approximate and separate from quote amounts.

## Verification
Test validation boundaries, ownership mapping, exact decimal round trips, status values, version conflicts and prod/demo contract parity. No SDK mocks as proof of database isolation. See [business rules](business-rules.md) and [use cases](application-use-cases.md).
