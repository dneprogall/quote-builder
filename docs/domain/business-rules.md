---
id: SPEC-DOM-RULES
title: Business Rules
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Business Rules

EB-001 pending. Working canonical wording of approved decisions; not implementation authorization. Sources: approved consolidation register, W2-B01/B02 and available Stage 05–06, 09, 12 decision context. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Validation matrix
| Field | Rule |
|---|---|
| Client name | Required, max 100 |
| Client email | Required on create and update, including inline creation. Validate under [CR-0010](../governance/CR-0010.md), max 254 |
| Client company / phone / address | Optional; max 150 / 40 / 500 |
| Profile display name | Max 100 |
| Business name / email / phone / address | Max 150 / 254 / 40 / 500; reject malformed nonempty email on profile save. Name and valid email required for PDF eligibility only |
| Quote number | Required, editable, max 50, unique per owner after outer trim ignoring case including Latin and Cyrillic. Preserve case in storage, display and documents. Punctuation, internal spaces and leading zeros remain significant. |
| Quote title / notes | Optional, max 150 / 2000 |
| Quote client | Required, belongs to same owner |
| Issue / expiry | Issue required and editable. Default once to the device-local calendar day at draft initialization. Midnight, zone changes and saves never reset it. Reject an explicitly cleared issue date. Expiry optional and no earlier than issue under [CR-0022](../governance/CR-0022.md). |
| Items | 1–50 items with stable IDs. Each saved description MUST contain at least one non-whitespace character and at most 500 characters in total. Temporary empty input is allowed while editing. Persist positions 1 through N without gaps ([CR-0002](../governance/CR-0002.md)). |
| Quantity / unit price / discounts / tax | Apply [decimal entry rules](../governance/CR-0011.md) including default tax, then [financial calculations](financial-calculations.md). |
| Preferences | EN/RU, light/dark; defaults EN/light; default currency USD, tax 0 |

For editable client, profile and quote text, trim only the outer whitespace of the entire field before requiredness and length checks. Preserve case, punctuation, internal spacing and line breaks. Reject blank required values, including manually cleared quote numbers. Save empty optional text as `null` under [CR-0009](../governance/CR-0009.md). For contact email, preserve case and validate the trimmed ASCII address with exactly one `@`, nonempty dot-separated local groups and a domain of at least two labels under [CR-0010](../governance/CR-0010.md). Use identical format checks in both modes without network requests. Account authentication is unchanged. Do not invent stricter validation. Validation MUST reject invalid values before persistence; database constraints enforce structural invariants independently.

## Client lifecycle
Duplicate names allowed. Create/edit/delete are owner-scoped; hard delete only when no quote references client. Database FK restriction is authoritative against races. Inline creation selects the new client without saving the quote. Client details expose related quotes. Confirm destructive actions; preserve form on conflict.

## Quote lifecycle
New quotes default to profile currency/tax, the initial local issue date and Draft. On successful creation or duplication allocate the next automatic number per owner from QT-0001 with at least four digits, skipping occupied candidates. Manual entries never advance the counter. Rename and deletion never rewind it. Freed numbers can be reused manually. Allow case-only edits of the same record. Reject manual collisions inline in the active language and retain the draft without substitution under [CR-0019](../governance/CR-0019.md). Duplicate an owned saved quote as a new Draft with a fresh ID and number, issue date captured on the device when duplication starts and no expiry. Preserve the client, title, notes, ordered line values, currency, discounts and tax rate. Assign fresh item UUIDs, recalculate totals and initialize new record metadata under [CR-0003](../governance/CR-0003.md). Leave the source unchanged. Status changes are explicit, unrestricted among supported statuses; no email or payment automation. Delete is hard delete with item cascade, subject to confirmation and ownership. Archive is outside P0 (REC-01).

Use accessible controls to add, remove and reorder items. After each change, assign consecutive positions starting at 1 in display order and preserve surviving item IDs. Order must survive save and reload. Validate descriptions on every save, including Draft and Save & Export. Quote save is atomic across header/items/totals, with expectedVersion on updates. No partial persistence, silent overwrite or automatic non-idempotent retry. A stale or failed save preserves input. Require confirmation before changing draft currency under [CR-0004](../governance/CR-0004.md). Without FX conversion, round unit prices and the active fixed discount to the target scale, recalculate and revalidate. Keep an excessive discount visible for correction and block save and Save & Export.

## Profile and export
Profile defaults apply to future quotes, not retroactive quote recalculation. Incomplete business details do not block core CRUD. PDF requires saved quote and live business name/email; shared preview/document model, separate EN/RU document language. No FX, status, payment details or logo in PDF. Save & Export saves dirty valid draft first, clean skips save; failed save prevents export; failed export does not undo save.

## Dashboard and demo
Use one UTC reference time for the current owner’s entire dashboard. Default to 30 days. Include the start of the selected period through the reference time using createdAt, with no lower bound for All time ([CR-0007](../governance/CR-0007.md)). The quoted amount KPI and [monthly chart](../governance/CR-0006.md) use saved Draft, Sent and Accepted quotes, excluding Rejected and Paid. Group the chart by UTC calendar month after filtering. Total Paid Amount sums Paid quote totals for the selected period in profile currency (owner decision W2-OI-01). FX approximation only in dashboard/editor/details, never persist converted quote values. Missing rates must not produce misleading partial totals. Demo follows the same business rules with isolated local persistence, synthetic seed, reset and no production fallback. Reset preserves preferences/FX/production data.

## Security and feedback
Ownership is enforced at adapter/database boundaries, not by trusting UI filters. Localized inline errors and success/error toasts; success only after confirmed persistence. See [error handling](../architecture/error-handling.md).
