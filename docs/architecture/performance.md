---
id: SPEC-PERF
title: Performance
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Performance

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Budgets
| Metric | Target |
|---|---|
| LCP field p75 | <=2.5 s |
| INP field p75 | <=200 ms |
| CLS field p75 | <=0.1 |
| Landing JS gzip | <=150 KB |
| App shell JS gzip | <=250 KB |
| Standard save | <=2 s |
| Standard PDF | <=3 s |
| 50-item PDF | <=10 s |

VAL-012/SPK-16 must define reference device/browser, network, dataset, cold/warm conditions, measurement boundaries and repeatable method. Lab results are not field p75 evidence. Apply [CR-0024](../governance/CR-0024.md) for the first P0 release. Measure the optimized candidate locally using the approved method even when representative field observations are unavailable. Report valid field data separately and refer observed breaches to the owner before clearance. Record revision, build, environment, raw results and limitations. No external telemetry P0.

## Implementation
Lazy routes and heavy PDF/chart modules, optimize landing images, avoid redundant renders, debounce search 300 ms, cancel or ignore stale results, paginate lists, server-side dashboard aggregates, appropriate indexes and query caching. Do not persist private cache. Measure actual production build, not development bundle. Review regressions before release; no threshold changes to hide failure. See [quality gates](../testing/quality-gates.md).
