---
id: EVID-M00-W3-DASHBOARD-20261218
title: Monthly dashboard and review queue reconciliation
type: evidence
status: Draft
scope: M00 / W3 / UJ-009
---
# Monthly dashboard and queue review on 2026-12-18

The owner accepted [CR-0006](../governance/CR-0006.md). The [dashboard specification](../product/features/dashboard.md) and [matrix](../governance/requirements-traceability.md) now link the monthly series to the same saved status set as the quoted amount KPI. [CR-0007](../governance/CR-0007.md) is a separate proposal. The following checks require no assumption about the initial period.

## Dashboard cases

| Scenario | Expected result |
|---|---|
| January Draft USD 100, January Paid USD 40, March Accepted USD 60, January through March selected | January 100, February 0, March 60. Quoted amount 160 and Paid amount 40. |
| Only Paid and Rejected quotes | The quoted amount chart is empty. Paid records still contribute to the separate Paid metric. |
| One eligible zero-priced Sent quote | Show an actual zero value. The chart has eligible data. |
| Missing required rate and no usable fallback for February only | February is unavailable. Other complete months remain visible. Withhold an affected period total under DSH-024. |
| Two monthly equivalents of USD 0.014 each | The two labels are USD 0.01 each. The independently rounded period amount is USD 0.03. |
| Quote issued in February but created at 00:00 UTC on 1 March | Count it in March when inside the selected interval. Filter out other owners before aggregation. |

Verify text equivalents, language and keyboard access in both themes. Use ADR-0004 for owner isolation in DSH-003, ADR-0003 for query ownership in DSH-005 and ADR-0014 for independent UTC fixtures in TST-013. These are relevance proposals. The product rules supply the actual status and time semantics. Candidate reviews are TASK-0121 through TASK-0128. Provider, local database, browser and artifact evidence remain pending.

## Queue classification

Numbers below are physical lines in [REVIEW-QUEUE.md](M00-W3-source-corrections/REVIEW-QUEUE.md), not requirement IDs. The [locator audit](M00-W3-source-corrections/QUEUE-LOCATOR-AUDIT.md) is a historical input. This pass examines 160 distinct entries in four overlapping groups. The other 398 are outside this pass, including fragments discussed in earlier reports. These counts do not measure acceptance.

- All 43 formatting entries consist of table dividers and code fences. Preserve the surrounding table contents and examples.
- The 60 source-line-10 entries with the explicit pending baseline wording describe provenance, work state and authorization. Retain them as context. They cover the original 23 metadata labels and 37 additional entries previously marked unmapped. No feature obligation or acceptance follows from those headers.
- The 34 candidate overlaps receive the contextual treatment below. No IDs are deleted.
- The 24 entries containing dashboard or period in their path or text are covered below. Line 447 also belongs to the metadata group.

### Candidate overlaps

| Lines | Disposition |
|---|---|
| 120 | DB-026 through DB-041 cover the aggregate transaction, ownership, validation, version comparison, counters and rollback. Apply DB-054 and DB-055 for the later item contract. Keep the RPC signature open. |
| 127–128 | DB-042 through DB-046 cover uniqueness and foreign keys. The table also contains field lists. Preserve those against the domain models and quote trace. Key constraints alone cannot stand in for field coverage. |
| 161 | SEC-022 through SEC-030 cover headers, service workers and source maps. Keep separate preview isolation under ARC-090 and VAL-008. Header values and callback checks still require evidence. |
| 185–186 | CI-015 through CI-026 and CI-035 through CI-039 cover pins, cache, cancellation, gate failure and retention. Preserve sanitized evidence and serialized authorized delivery separately. Candidate workflow filenames remain provisional. |
| 196 | INF-017 through INF-026 cover the cost ceiling, hosting candidate and repository. Keep release method under REL-020. Provider eligibility remains unverified. |
| 220–222 | REL-010 through REL-016 cover acceptance, authorization, recording and build identity. CI-019 also applies to cross-revision reuse. Version labels are release context and require no automatic tagging. |
| 356–358, 361–364 | FIN-027 through FIN-039 record currency precision and input ranges. The examples and golden approval remain distinct from these bounds. |
| 380–381 | DOC-029 through DOC-032 cover owner review, impact analysis and targeted regression evidence. A decision alone cannot satisfy the regression requirement. |
| 535–549 | AGP01 through AGP15 correspond in sequence to AGT-001 through AGT-015. Preserve each separate prohibition, including hiding failures, substituting mocks, changing expectations and bypassing CI. |

### Dashboard and period references

| Lines | Disposition |
|---|---|
| 75–76 | Routing families establish dashboard access in both modes. Exact route literals still require reconciliation. |
| 100–101, 312 | Confirmed quote changes affect totals and recent quotes. Profile currency changes affect monetary projections. Verify invalidation after success and isolation on failure. |
| 112, 121, 143, 326 | Read independent results scoped to the owner and UTC period. Group by source currency before the application applies FX. Use CR-0005 and CR-0006 for rounding and chart eligibility. Retain unrelated operations on the same source lines. |
| 224 | Release smoke includes dashboard access. This is a future release check, separate from M08 acceptance. |
| 274, 285, 290, 301–302 | Preserve chart and KPI wrappers, independent failures, both pending visual references and the current sixth KPI under DSH-019. Old wording about the missing KPI is historical. |
| 416, 419, 447 | Earlier batch reports and baseline metadata. The owner resolved the sixth KPI and journey numbering. No older pending wording overrides that decision. |
| 463, 480, 486 | The feature index points to M08. UJ-003 reaches the dashboard after authentication. UJ-009 covers period, charts, recent records and FX failures. |
| 499, 526, 562 | Combine manual states, real grouped queries, synthetic failure scenarios and provider validation. M08 timing does not waive earlier gates or authorize experiments. |

## Review evidence

Planning under [handoff step 3](../implementation/local-handoff.md) on macOS arm64. Git reported branch `master` at `918365067824cda2099e3a79430ed7edfa512cd3` with earlier local W3 work. Input matrix SHA-256 was `791650863955aca217f40e1494d7b2b9b511fafaaa99217bf4b35304b549b910`.

Python date arithmetic checked the proposed example dates at 18 December 2026, leap day 2024 and 1 January 2027. Decimal examples use synthetic inputs. These are documentation checks only. No application code, database operation, experimental provider call, test change or commit was authorized. RED is inapplicable. W3 remains open.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks confirmed the 859-entry input prefix hash, 868 unique matrix IDs and valid source locators, relative links across 32 local documents, source row coverage, queue group counts and the calendar examples. No baseline or task approval is implied.
