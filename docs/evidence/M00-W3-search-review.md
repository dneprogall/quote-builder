---
id: EVID-M00-W3-SEARCH-20261218
title: Search recovery and source coverage reconciliation
type: evidence
status: Draft
scope: M00 / W3 / CR-0015, W3-OI-01 and W3-OI-04
---
# Search recovery and source coverage reconciliation

The owner accepted [CR-0015](../governance/CR-0015.md) on 2026-12-18. [NAV-023 through NAV-040](../governance/requirements-traceability.md) refine CR-0008 without changing path patterns, parameter names, sorting, page size or the client debounce. ADR-0003 retains URL ownership of the reference and ADR-0007 applies to isolation. The source entry points are SRC-01 rows 021, 023 and 083.

## Navigation review

| Condition | Expected observation for later verification |
|---|---|
| Valid current-tab reference | Restore the term on list return and history traversal. Never derive access rights from the reference. |
| Empty search or ordinary unsearched page | Omit q. Preserve valid page navigation when no search changed. |
| Nonempty search edited | Replace the current entry and reset to page one. Preserve earlier committed filter and sort transitions. |
| Reload, copied link in a new tab, unknown or wrong-list reference | Remove q and page by replacement. Retain valid filters and sorting. Explain the reset in the active UI language. Never submit the reference as literal search text. |
| Logout, expiry or account change | Discard private lookup data. A later sign-in cannot restore it through a previous URL. |
| Demo reset | Invalidate demo references independently of private mode. Check both directions of mode isolation. |
| Data request | Check repository transport and provider logging independently of the navigation URL. Inspect diagnostics, referrers, browser storage and evidence using synthetic inputs only. |

W3-OI-04 has current mappings for the 19 secondary rows in the [risk review](M00-W3-risk-review.md) and a decision for search privacy. The documentation question is resolved. Browser behavior, hosting headers, request logging, risk reassessment and control effectiveness still require evidence at their respective gates.

## Source review precedence

The [original crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md) preserves historical candidates. Use the [consolidation register](../governance/consolidation-register.md) for disposition, then the reviews below for the current references. Use the [risk review](M00-W3-risk-review.md) for its 15 explicit partial rows in preference to the earlier suggestions. This review supplies additional corrections. Do not union earlier lexical matches with reviewed targets. Rejected selections are exclusions, not authorization for features.

| Review supplying the primary link | Rows | Originally labeled candidate |
|---|---:|---:|
| [Currency and source review](M00-W3-currency-review.md) | 27 | 25 |
| [Quote review](M00-W3-quote-review.md) | 13 | 6 |
| [Item review](M00-W3-item-review.md) | 10 | 10 |
| [Delivery review](M00-W3-duplication-review.md) | 27 | 26 |
| [Decision review](M00-W3-decision-review.md), REC-03, REC-05 and the two SRC-01 deferrals | 4 | 0 |
| [Portfolio review](M00-W3-portfolio-review.md) | 130 | 90 |
| [Partial source review](M00-W3-risk-review.md) | 15 | 2 |
| Excluded by the register | 67 | 0 |
| Total | 293 | 159 |

The count uses a single primary review per source row even where multiple controls apply. A link establishes a tracing path only. Atomic completeness and ADR applicability remain separate W3 checks.

## Corrections and additions

| Source rows | Reason and current links |
|---|---|
| SRC-01-ROW-029 and 030 | REC-03 uses PRD-011, PRD-012, ARC-019 and A11Y-017. REC-05 uses NAV-001 and DEM-001 through DEM-008. |
| SRC-01-ROW-039 and 049 | PRD-049 through PRD-054 preserve the six deferred extensions. ARC-022 and INF-021 distinguish local sanitized diagnostics from deferred external telemetry. |
| SRC-01-ROW-041 and 043 | ARC-134 documents the React allocation separately from ARC-010. ARC-093, ARC-095, ARC-097 and ARC-125 distinguish server state, list parameters, UI state and stale requests. |
| SRC-02-ROW-134 | DOC-054 links the accepted-ADR obligation to EBC-07. The current decisions still require owner review. |
| SRC-02-ROW-225 and 226, SRC-01-ROW-086 | CI-045 through CI-048 require PR checks and a build. CI-019 only forbids reusing another revision's build. CI-022 through CI-026 cover failure propagation. |
| SRC-02-ROW-240 through 249, SRC-01-ROW-087 | DOC-055 through DOC-064 trace the ten documentation subjects. UX-024 still requires authentic synthetic captures. TASK-0011 and TASK-0160 are candidate delivery points only. |
| SRC-02-ROW-282 and 285 | INF-028 covers eligibility independently of the INF-023 project cap. ARC-134 and PRD-008 limit the web allocation to this React project. |

The 226 non-rejected rows have current requirement anchors. All 67 rejected rows retain their register dispositions. W3-OI-01 is resolved for row coverage, including the [amendment review](M00-W3-provenance-review.md). W3-OI-02 and W3-OI-03 still require semantic checks. In particular FX-009 through FX-013 address caching and fallback but leave timestamp and stale display semantics open in the [provider specification](../integrations/exchange-rate-provider.md) L16. [CR-0016](../governance/CR-0016.md) proposes the remaining behavior.

## Evidence

Planning on 2026-12-18, macOS arm64, branch `master`, input revision `918365067824cda2099e3a79430ed7edfa512cd3` with local W3 edits. Input matrix SHA-256 was `232b2bc0dcd9f3e08863915e7c4465ecefab50518fd6b6eee4bf2a2d6301e341`. No implementation, provider call, browser test, CI, protected change or baseline acceptance. RED is inapplicable to this documentation review.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks confirmed 1,051 unique matrix IDs and source locations, the unchanged 1,010-row prefix, 60 documents checked for local links, 18 search decision locations and eight affected specifications. Cross-checking the earlier review tables with the corrections above reproduced all 293 dispositions and the 159 candidate counts. This establishes row-level coverage only. No browser, hosting or transport privacy result is inferred.
