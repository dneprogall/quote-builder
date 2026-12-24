---
id: SPEC-DOM-RULES
title: Business Rules
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Business Rules

EB-001 pending. Working canonical wording of approved decisions; not implementation authorization. Sources: approved consolidation register, W2-B01/B02 and available Stage 05–06, 09, 12 decision context. Atomic IDs and historical audit pending W3.

## Validation matrix
| Field | Rule |
|---|---|
| Client name | Required, max 100 |
| Client email | Required, valid email, max 254 |
| Client company / phone / address | Optional; max 150 / 40 / 500 |
| Profile display name | Max 100 |
| Business name / email / phone / address | Max 150 / 254 / 40 / 500; name and valid email required for PDF eligibility only |
| Quote number | Required, editable, max 50, unique per owner |
| Quote title / notes | Optional, max 150 / 2000 |
| Quote client | Required, belongs to same owner |
| Issue / expiry | Issue required, defaults today; expiry optional, not before issue |
| Items | 1–50; stable IDs and ordered positions; description max 500 |
| Quantity / unit price / discounts / tax | See [financial calculations](financial-calculations.md) |
| Preferences | EN/RU, light/dark; defaults EN/light; default currency USD, tax 0 |

Exact whitespace normalization, email grammar, optional empty representation, line-description requiredness and position base require historical confirmation or explicit contract resolution before dependent tests are frozen. Do not invent stricter validation. Validation MUST reject invalid values before persistence; database constraints enforce structural invariants independently.

## Client lifecycle
Duplicate names allowed. Create/edit/delete are owner-scoped; hard delete only when no quote references client. Database FK restriction is authoritative against races. Inline creation selects the new client without saving the quote. Client details expose related quotes. Confirm destructive actions; preserve form on conflict.

## Quote lifecycle
New quotes default to profile currency/tax, issue today and Draft. Allocate automatic QT-0001-style number per owner; editable numbers remain unique. Handle collisions without overwriting. Duplicate creates new quote identity and number, Draft, today, no expiry; exact line-ID regeneration and copied optional fields require contract confirmation. Status changes are explicit, unrestricted among supported statuses; no email or payment automation. Delete is hard delete with item cascade, subject to confirmation and ownership. Archive is outside P0 (REC-01).

Add/remove/reorder items with accessible controls; order must survive save/reload. Quote save is atomic across header/items/totals, with expectedVersion on updates. No partial persistence, silent overwrite or automatic non-idempotent retry. A stale or failed save preserves input. Currency change warns that amounts are not converted, rounds monetary inputs to new currency precision and revalidates; exact interaction and affected-field matrix remain open before editor implementation.

## Profile and export
Profile defaults apply to future quotes, not retroactive quote recalculation. Incomplete business details do not block core CRUD. PDF requires saved quote and live business name/email; shared preview/document model, separate EN/RU document language. No FX, status, payment details or logo in PDF. Save & Export saves dirty valid draft first, clean skips save; failed save prevents export; failed export does not undo save.

## Dashboard and demo
Owner-scoped aggregate queries; period uses createdAt UTC. Monetary quoted total excludes Rejected and Paid. Exact sixth KPI remains W2-OI-01; do not infer it. FX approximation only in dashboard/editor/details, never persist converted quote values. Missing rates must not produce misleading partial totals. Demo follows the same business rules with isolated local persistence, synthetic seed, reset and no production fallback. Reset preserves preferences/FX/production data.

## Security and feedback
Ownership is enforced at adapter/database boundaries, not by trusting UI filters. Localized inline errors and success/error toasts; success only after confirmed persistence. See [error handling](../architecture/error-handling.md).
