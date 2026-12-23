---
id: SPEC-TST-COVERAGE
title: Test Coverage Matrix
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Test Coverage Matrix

Working canonical specification; EB-001 pending. Based on the approved consolidation register, original source requirements and available Stage 09–13 decision context. Atomic requirement IDs and independent historical audit remain pending. No implementation authorization.

## Coverage policy
Generate line and branch reports and publish sanitized CI artifacts. Approved branch thresholds: finance engine >=95%; domain validation, application use cases, URL codecs, data mappers, FX, demo and PDF document model >=90%; shared utilities >=85%. No universal UI or global 100% threshold. Exact module/glob classification and enforcement configuration must be reviewed before implementation; do not use global averages to conceal a deficient protected module. Meaningful tests for every behavior-bearing export remain mandatory regardless of percentage. No exclusion to hide uncovered behavior.

## Initial verification inventory
This is a group-level planning matrix, not atomic W3 traceability. All rows Planned; no test results exist. Expand with requirement IDs, task IDs, test paths, revision and evidence when available.

| Area | Required behavior | Method | Earliest milestone |
|---|---|---|---|
| Architecture | Allowed and forbidden imports, mode composition | Static positive/negative checks | M01–02 |
| DS | Variants, keyboard, focus, errors, stories before use | Component, Storybook, axe | M02 onward |
| Auth/profile | Session, protected routes, password change, initialization, ownership, OCC | Unit, integration, real DB, browser | M03 |
| Clients | CRUD, search race, sort, page, URL, invalid fields, conflict | Unit/component/contract | M04 |
| Client references | Delete restriction, cross-owner FK, related quotes | Real DB, contract, browser | M05–06 |
| Finance | Exact decimal sequence, all scales, ties, bounds, discounts, tax, zero, max | Independent goldens, unit | M05 |
| Quote persistence | Atomic save, raw scale, rollback, OCC, counter concurrency, RLS | Real DB and contracts | M05 |
| Editor/list | Reorder, dirty guard, save snapshot, newer edits, filters, single-currency total sort | Component/integration/E2E | M06 |
| PDF | Saved revision parity, eligibility, Cyrillic, multipage, demo marking, export failure | Model unit, actual PDF, browser | M07 |
| FX/dashboard | 90 pairs, cache/stale fallback, no partial aggregate, period and currency grouping | Unit, provider spike, integration | M08 |
| Demo | Seed, reset, corruption, cross-tab, no production access | Contract, browser | M09 (incremental earlier) |
| Localization/theme | EN/RU labels, formatting, persistence, contrast | Component, manual, browser | M02 onward |
| System | Critical journey, account switching, responsive/a11y, performance, security | Full integration/release suite | M10–11 |

Matrix lifecycle: Planned / Implemented / Passed / Failed / Blocked / Not Applicable. A test existing does not imply passing; a pass is revision-bound. Inconclusive and Not Run verification evidence must remain explicit in reports. See [strategy](testing-strategy.md), [finance](../domain/financial-calculations.md) and [data contracts](../data/data-access-contracts.md).
