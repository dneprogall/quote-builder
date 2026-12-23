---
id: SPEC-DSH
title: Dashboard
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Dashboard

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Dashboard MUST show total, draft, accepted and paid counts, quoted monetary total excluding rejected/paid, and Total Paid Amount (sum of Paid quote totals in profile currency for the selected period). Show status donut, monthly chart, recent five and Create Quote CTA. Default to 30 days. Apply the [selected UTC creation period](../../governance/CR-0007.md) to all six KPIs, both charts and the five most recently created quotes within that period. Options are 30 days, 90 days, 6 months, 12 months and all time. Server aggregates MUST be owner-scoped. Monetary values use approximate profile-currency FX; missing rates MUST NOT produce misleading partial totals. Round each monetary result once at profile currency precision under [CR-0005](../../governance/CR-0005.md). Derive period totals independently of rounded month labels. Apply [FX freshness](../../governance/CR-0016.md) per monetary KPI and month. Display the oldest effective date used and mark a complete result stale when any required rate is stale. A missing required rate takes precedence. Independent query failures MUST preserve unaffected sections.

## Quoted amount by month

Show one [monthly series](../../governance/CR-0006.md) for saved Draft, Sent and Accepted quotes belonging to the current owner. Filter by the selected period using createdAt in UTC before grouping chronologically by calendar month. Include only the selected part of each boundary month. Apply the same currency grouping and final rounding as the quoted amount KPI to each month independently.

If no eligible quotes exist in the selected period, show an empty state. For a nonempty selection, show zero for months without eligible quotes, including empty months at the edges of the selected range. For All time, begin the series in the first eligible month. Preserve a genuine zero amount. If a required rate and valid fallback are missing, mark only the affected month unavailable and keep other complete months visible. Provide an accessible text alternative with the same months, amounts and availability states.
