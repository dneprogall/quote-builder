# R8 focused semantic reconciliation

Reviewed canonical financial tables against R7 candidate wording. Coverage here means documented obligation, not executed test.

| Locator | IDs | Finding |
|---|---|---|
| financial-calculations.md:17 | FIN-027 | Currency precision covered:  /  USD, EUR, GBP, CAD, AUD, CHF, TRY, AED  /  2  /  |
| financial-calculations.md:18 | FIN-028 | Currency precision covered:  /  JPY  /  0  /  |
| financial-calculations.md:19 | FIN-029 | Currency precision covered:  /  KWD  /  3  /  |
| financial-calculations.md:23 | FIN-030 FIN-031 | Quantity bounds and scale covered:  /  Quantity  /  0.001–999999  /  3  /  |
| financial-calculations.md:24 | FIN-032 FIN-033 | Price bounds and scale covered:  /  Unit price  /  0–999999999  /  Currency precision  /  |
| financial-calculations.md:25 | FIN-034 FIN-035 FIN-036 FIN-037 | Percentage bounds and scale covered:  /  Line discount / quote percentage discount / tax  /  0–100  /  2  /  |
| financial-calculations.md:26 | FIN-038 FIN-039 | Fixed discount bounds and scale covered:  /  Quote fixed discount  /  0–subtotal  /  Currency precision  /  |

## Schema overlap review

| IDs | Finding |
|---|---|
| DB-039 / DB-042 | Manual number uniqueness is a specific case of general owner/number uniqueness. Retain both IDs pending canonical alias decision; use shared constraint test plus manual-number case. |
| FIN-022 / FIN-046 | Both require summing rounded line nets; FIN-022 explicitly excludes unrounded gross. Retain as linked verification obligations, not two independent coverage claims. |

## Remaining blockers

FIN-044 historical operand confirmation remains blocked. Source crosswalk, remaining queue, full atomicity and ADR applicability remain incomplete. No technical verification run.
