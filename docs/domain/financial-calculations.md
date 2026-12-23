---
id: SPEC-FIN
title: Financial Calculations
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Financial Calculations

EB-001 pending. Working canonical wording of approved decisions; not implementation authorization. Sources: approved consolidation register, W2-B01/B02 and available Stage 05–06, 09, 12 decision context. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Numeric contract
Use decimal.js and exact decimal strings across domain/application/transport boundaries; PostgreSQL NUMERIC storage. Never compute money using JS Number arithmetic, including intermediate percentages. Configure sufficient decimal precision to avoid premature rounding for maximum supported inputs; verify configuration in M05. SPK-08 must demonstrate lossless transport before dependent persistence work. Database enforces raw scale/range before coercion, structural consistency and ownership; frontend is authoritative for calculation, not a tamper-proof accounting system.

| Currency | Decimal places |
|---|---:|
| USD, EUR, GBP, CAD, AUD, CHF, TRY, AED | 2 |
| JPY | 0 |
| KWD | 3 |

| Input | Inclusive bounds | Maximum scale |
|---|---|---:|
| Quantity | 0.001–999999 | 3 |
| Unit price | 0–999999999 | Currency precision |
| Line discount / quote percentage discount / tax | 0–100 | 2 |
| Quote fixed discount | 0–subtotal | Currency precision |

Zero-priced items and zero totals are valid. Reject negative values, non-finite values, excessive input scale and unsupported currencies. Locale-specific parsing/formatting must not change exact numeric values. For editable financial fields in both locales trim outer whitespace and require ASCII digits with an optional single dot or comma followed by digits. Every separator denotes a decimal fraction. Reject grouping, signs, exponents and symbols. Count all raw fractional digits including trailing zeros before normalization. Never round invalid input. After validation serialize as a plain decimal string with a dot when fractional, no redundant leading or trailing zeros and zero as `0` under [CR-0011](../governance/CR-0011.md). Display precision and confirmed currency changes retain their own rules.

## Calculation sequence
Let R(x) be decimal ROUND_HALF_UP to quote currency precision. All multiplication, division and addition before R use exact decimal arithmetic with sufficient working precision.

1. For each line: gross = R(quantity × unitPrice).
2. Line discount = R(gross × lineDiscountPercent / 100).
3. Line net = gross − line discount.
4. Subtotal = sum of rounded line nets.
5. Quote discount = 0 for None; R(subtotal × percent / 100) for Percentage; validated fixed amount for Fixed.
6. Taxable amount = subtotal − quote discount.
7. Tax = R(taxable amount × taxRate / 100).
8. Total = R(taxable amount + tax).
9. Savings before tax = sum of line discounts + quote discount.

Do not apply tax before discounts, sum unrounded gross values, or recompute totals independently in UI/PDF. No negative totals. Fixed discount cannot exceed subtotal. Revalidate fixed discount after edits. Persist exact totals from the validated snapshot atomically with items. Preview/PDF use the saved revision. The rounding operand for line discount MUST be the rounded gross, explicitly confirmed by the owner in R21.

## Independent candidate golden examples
These examples are derived from the documented sequence, not copied from engine output. They are proposed verification fixtures, not yet owner-approved protected tests. All rows have one line unless stated; unspecified discounts/tax are zero.

| Case | Currency | Qty × price | Line % | Quote discount | Tax % | Gross | Line discount | Subtotal | Quote discount amount | Tax | Total |
|---|---|---|---:|---|---:|---:|---:|---:|---:|---:|---:|
| F01 | USD | 3 × 0.01 | 50 | None | 0 | 0.03 | 0.02 | 0.01 | 0.00 | 0.00 | 0.01 |
| F02 | USD | 2 × 10.00 | 10 | 25% | 20 | 20.00 | 2.00 | 18.00 | 4.50 | 2.70 | 16.20 |
| F03 | JPY | 0.5 × 3 | 25 | None | 10 | 2 | 1 | 1 | 0 | 0 | 1 |
| F04 | KWD | 0.5 × 0.003 | 25 | None | 50 | 0.002 | 0.001 | 0.001 | 0.000 | 0.001 | 0.002 |
| F05 | USD | 1 × 10.00 | 0 | Fixed 10.00 | 100 | 10.00 | 0.00 | 10.00 | 10.00 | 0.00 | 0.00 |
| F06 | USD | 1 × 0.00 | 100 | None | 100 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |

Multi-line F07: two USD lines each quantity 0.5, price 0.01, no discounts/tax. Each gross rounds to 0.01; subtotal and total are 0.02, not 0.01. F08: maximum quantity and unit price across 50 lines, with 100% tax and no discounts, must remain exact and within approved storage capacity; expected total 99999899900000100 (currency-scale formatting as applicable). Verify actual DB capacity and transport in W2-B04/SPK-08.

## Currency and FX
For a confirmed draft currency change under [CR-0004](../governance/CR-0004.md), apply exact decimal HALF_UP to each unit price and the active fixed quote discount at the target currency scale. Keep quantities and percentage rates unchanged. Recompute from the revised inputs using the sequence above. Reject a fixed discount above the new subtotal without clamping or displaying a negative total. FX is a separate approximate read-only projection; same-currency amounts need no rate. Cache public rates 24 hours with last-success fallback and stale indication. Candidate provider must cover all 90 directed pairs (VAL-004). No partial misleading aggregate, no converted amount persisted or printed. For each dashboard monetary result, including each monetary chart bucket, sum eligible saved totals by original currency, multiply each group by its validated directed rate and add the products using exact decimals. Use identity for the profile currency. Apply HALF_UP once to the final result at profile currency precision. Compute period results from underlying values independently of rounded chart labels ([CR-0005](../governance/CR-0005.md)). Apply [CR-0016](../governance/CR-0016.md) independently per result. Any missing required rate makes it unavailable. Otherwise any stale required rate marks the whole result stale. Show the oldest effective date used, identified as such when dates differ. Identity requires no lookup or warning.

## Verification gate
M05 independent goldens before engine/editor; finance branch coverage >=95%. Include ties, zero, full discounts, fixed discount above subtotal rejection, scale/range boundaries, all currency precisions, multiple lines, maximum values, ordering invariance of totals and transport round trip. Test actual persisted/preview/PDF parity in downstream milestones. Expected values MUST NOT be generated by production engine; protected tests may not be weakened to obtain green. The operand is resolved; remaining golden approval and transport checks still apply. No implementation or test execution is claimed here.
