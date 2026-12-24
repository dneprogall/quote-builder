---
id: SPEC-DSH
title: Dashboard
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Dashboard

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Dashboard MUST show total, draft, accepted and paid counts, quoted monetary total excluding rejected/paid, and a sixth KPI whose exact wording remains pending historical confirmation. Show status donut, monthly chart, recent five and Create Quote CTA. Period uses createdAt UTC: 30/90 days, 6/12 months, all. Server aggregates MUST be owner-scoped. Monetary values use approximate profile-currency FX; missing rates MUST NOT produce misleading partial totals. Independent query failures MUST preserve unaffected sections.
