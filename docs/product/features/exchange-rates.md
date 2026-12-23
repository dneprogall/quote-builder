---
id: SPEC-FX
title: Exchange Rates
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Exchange Rates

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Support USD EUR GBP CAD AUD CHF TRY AED JPY KWD; candidate Frankfurter v2 MUST pass VAL-004 for all 90 directed pairs. Approximate conversions in dashboard/editor/details only, never mutate quote values or PDF. Cache public rates 24h in localStorage with last-success fallback; communicate stale/unavailable rates and avoid misleading partial totals. Keep original quote values visible alongside approximate conversions. Show effective dates and localized stale or unavailable states under [CR-0016](../../governance/CR-0016.md), including fallback without a second expiry cutoff. A confirmed [draft currency change](../../governance/CR-0004.md) rounds and revalidates inputs without applying an exchange rate. Saved values remain unchanged until a successful save.
