---
id: EVID-M00-W3-NAVIGATION-20261218
title: Navigation and business contract review
type: evidence
status: Draft
scope: M00 / W3 / navigation, data, integrations, domain and product
---
# Navigation and business contract review on 2026-12-18

The owner approved [CR-0008](../governance/CR-0008.md). NAV-005 through NAV-022 supplement the [matrix](../governance/requirements-traceability.md). ARC-028 and ARC-029 retain the original historical review request. The current decision supplies the missing authority for literal paths and list behavior. The available Stage 07 summary only establishes the mode boundaries and guards.

## Navigation checks

The [routing table](../architecture/routing-and-navigation.md) contains three public paths, two mode roots and nine suffixes shared between app and demo. Both roots replace history with their respective dashboards after applicable guards. The 23 expanded patterns are documentation entries. They do not imply that authenticated paths work in a demo-only preview.

| Scenario | Proposed observable check |
|---|---|
| Quote creation | Resolve `/app/quotes/new` and `/demo/quotes/new` as creation. Do not attempt record lookup with the reserved segment. |
| Sorting and pagination | Supply 21 records with equal primary sort values. Verify ascending ID order across the page boundary in production and demo. Clients use name ascending and quotes use createdAt descending by default. |
| Search and history | On page two, edit a synthetic search term several times. Replace the current entry and return to page one. Push a committed sort, open details and return. Check Back and Forward independently. |
| Currency filter | Sort by total under a single currency. Clear the currency and inspect canonical state, page reset and restored prior state via Back. |
| Access and privacy | Verify session bootstrap, safe return navigation, owner denial and private state cleanup independently of route matching. Preserve VAL-007 and VAL-008. |

Search in a URL can remain in browser history and copied links. Replacing a history entry still leaves the latest query visible. Under NAV-022 and SEC-026, use synthetic markers when inspecting referrer behavior, logs and artifacts. Review actual browser and hosting behavior before implementation and deployment. No privacy pass is inferred from URL design.

## Additional queue reconciliation

Line numbers refer to the historical [review queue](M00-W3-source-corrections/REVIEW-QUEUE.md). These 99 entries are distinct from the [dashboard](M00-W3-dashboard-review.md) and [architecture](M00-W3-period-review.md) passes. The combined review spans 363 of 558 entries. The 195 outside these three passes may have other supporting evidence. Grouping records context and gaps, not automatic acceptance.

| Queue lines | Disposition and verification |
|---|---|
| 105, 106, 123, 130 | Application owns behavioral ports. ARC-083 through ARC-086 separate adapters from presentation. Preserve table headers for context. No signature is frozen by a heading. |
| 108–111 | AUT-001, PRF-002, CLT-001 and QTE-001 describe operations. Apply DB-001 through DB-005 for immutable writes, conflicts, isolation and adapter parity. Exact delete and status signatures remain open. |
| 113–115 | FX-010 through FX-014, PDF-003 and DEM-003 separate rate failure, export failure and reset. Check stale rates, preserved saves and preference isolation independently. |
| 116 | CR-0008 resolves list defaults, tie-breaking and URL names. ARC-129 requires bounded server pagination. DB-015 protects owner information when a result is unavailable. |
| 118 | FIN-015, FIN-016 and DB-009 through DB-010 require exact strings and actual RPC and database readback. SPK-08 remains mandatory. |
| 125–126, 129 | PRF-021, CLT-005 through CLT-013 and DB-038 through DB-039 distinguish profile ownership, client fields and owner counters. Test collision handling without imposing gapless numbering. |
| 132–135 | DB-014, DB-044, DB-047 through DB-049 and SEC-031 through SEC-035 cover the access matrix. Inspect grants and use real isolated owner, foreign and anonymous contexts. Counter access is internal only. |
| 137 | AUT-001 through AUT-005, AUT-018 and PRF-010 cover lifecycle and signup limits. Profile initialization remains unresolved and password change depends on VAL-006. |
| 139–140 | DEM-001 through DEM-007 plus CR-0002 and CR-0003 constrain isolated persistence. Exercise quota and corruption handling, reload, cross-tab writes and reset after SPK-11. |
| 142 | FX-005 and FX-014 through FX-021 require actual directed pair coverage, validated metadata and no private payloads. Fixture calculations cannot establish provider eligibility. |
| 145–146 | PDF-001, PDF-005 through PDF-011 and PDF-018 through PDF-027 cover saved inputs, eligibility, naming, output and exclusions. Renderer choice and font evidence remain gated. |
| 148 | ARC-018, DB-004, DB-010 and TST-028 through TST-031 apply to normalized failures, exact readback and contract tests. Preserve separate local privilege, rollback and concurrency checks. |
| 307, 330, 346, 354, 359, 366 | Use-case, field, entity, currency, input and example column headers. No standalone behavior follows from a header. |
| 309–311 | AUT-001 through AUT-005 and ARC-039 cover authentication and safe restoration. Prevent late results restoring the previous account. Verify authenticated password change only after validation. |
| 313–316 | CLT-014 through CLT-018 and DB-044 cover related records, inline selection, preserved conflicts and deletion races. Read paths must enforce the same ownership as mutations. |
| 317–322 | QTE-013 through QTE-017, QTE-059, CR-0003 and CR-0008 cover list, create, edit, duplication and status. Do not infer exact concurrency tokens for delete or status changes. |
| 323–325 | ARC-096, PDF-001, PDF-003 and PDF-026 keep calculations pure, documents based on saved revisions and rendering failures independent of successful writes. |
| 327–328 | CR-0005, DEM-003 and ARC-047 cover missing rates, reset isolation and visible storage failures. The two operations have different recovery paths. |
| 332–336 | CLT-006 through CLT-010 and PRF-011 through PRF-016 establish field limits and PDF-only business eligibility. [CR-0009](../governance/CR-0009.md) proposes text normalization. Email syntax remains open. |
| 337–343 | QTE-018 through QTE-032, QTE-053, QTE-054 and CR-0002 cover fields and item ordering. Keep monetary bounds in FIN-030 through FIN-041 and profile defaults in PRF-004, PRF-005, PRF-019 and PRF-020. |
| 344 | CR-0002 and CR-0004 resolve ordering and currency interaction. Preserve atomicity, explicit retries and newer edits under QTE-013 through QTE-017. |
| 348–352 | Compare conceptual profile, client, quote, item and counter fields against the [earlier entity review](M00-W3-quote-review.md). Mapping and database constraints still require separate evidence. |
| 365, 368–373 | F01 through F06 are independent candidate examples. Rational arithmetic matched all six output columns for each case. FIN-025 and TST-017 still require separate golden governance. |
| 374 | CR-0004 controls changes to editable quote currency. CR-0005 controls approximate dashboard projection. Neither authorizes persisted FX conversions. |
| 456–457, 459–462, 464–468 | The functional index locates nine non-dashboard features and milestone references. Feature documents own behavior. The dashboard reference was addressed in the earlier pass. |
| 470 | Preserve accessibility, owner isolation, performance, financial goldens and zero-cost constraints. Use the [secondary review](M00-W3-decision-review.md) and actual gate evidence for each subject. |
| 475–476, 478–479, 481–485, 487 | The original journey table now uses approved UJ numbering. Check demo, signup, client, quote, export and preference paths against the [journey trace](../product/user-journeys.md) and failure review. Numbering changes retire no behavior. |

## Evidence

Planning on macOS arm64, branch `master`, input revision `918365067824cda2099e3a79430ed7edfa512cd3` with earlier local W3 edits. Input matrix SHA-256 was `568567e02e331288f12734389c9abc3f265e081ce769cebb3091bbb525142e4c`.

Python standard-library checks compared route patterns with the decision, expanded both modes and checked all seven URL keys. The initial path matcher required a character after the slash and missed the root. Correcting that matcher retained the expected route count. For F01–F06, exact fractions and integer rounding at currency scale reproduced gross, line discount, subtotal, quote discount, tax and total. The original examples were unchanged.

No browser behavior, database constraint, hosting control or application test was executed. RED is inapplicable to documentation. No approval of EB-001, protected fixture or implementation task is implied.

Passed on 2026-12-18. `git diff --check` and Python checks confirmed 897 unique IDs and source locations, the original 879-entry matrix prefix hash, relative links across 38 local documents, 23 path patterns, seven URL keys and 99 distinct queue entries. The initial combined check reused the queue variable for a fractional quantity. Distinct variable names restored the check with unchanged expectations.
