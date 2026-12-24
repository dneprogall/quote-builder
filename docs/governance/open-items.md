---
id: SPEC-DOC-OPEN
title: Open Items
type: governance
status: Draft
scope: QuoteBuilder
---
# Open Items — current disposition

EB-001 accepted on 2026-12-21 at `adf65d1`. Historical wording is retained in HISTORICAL-OPEN-ITEMS-R21.md, not authoritative for current status.

| Item | Status | Disposition |
|---|---|---|
| W2-OI-01 | Resolved | Owner approved Total Paid Amount; DSH-019. |
| Line discount operand | Resolved | Owner approved rounded gross; FIN-044. Golden approval remains pending. |
| W2-OI-02 | Resolved | Owner approved UJ-001–UJ-010 replacing historical numbering only; preserve all approved requirements. Core and recovery paths recorded for ten journeys. Task-level acceptance cases remain pending. |

## Validation register
| ID | Objective | Investigation | Latest permissible gate | Result |
|---|---|---|---|---|
| VAL-001 | Supabase Free eligibility | SPK-01 | Gate A / before hosted adoption | Passed (documentary scope, [W4 evidence](../evidence/M00-W4-eligibility-review.md)) |
| VAL-002 | Cloudflare Pages Free eligibility | SPK-02 | Gate A / before hosting adoption | Passed (documentary scope, [W4 evidence](../evidence/M00-W4-eligibility-review.md)) |
| VAL-003 | GitHub Free controls | SPK-03 | Gate A / before relying on repository controls | Passed ([sandbox checks](../evidence/M00-W4-github-controls.md), revalidate before project reliance) |
| VAL-004 | All 90 directed FX pairs | SPK-09 | Before FX adoption | Not Run |
| VAL-005 | Runtime and dependency compatibility | SPK-04/05 | Before dependency adoption | [SPK-04](../evidence/M01-SPK-04.md) and [SPK-05](../evidence/M01-SPK-05.md) passed locally. Owner approved the frontend matrix on 2026-12-21. Owner accepted all four [local DB tools](../evidence/M01-SPK-06-preflight.md) on 2026-12-22 for local SPK-06 only. |
| VAL-006 | Secure password change | SPK-07 | Before auth implementation dependent on it | Not Run |
| VAL-007 | SPA deep links and missing asset 404 | SPK-12 | Before hosting behavior acceptance | Not Run |
| VAL-008 | Preview noindex and isolation | SPK-13 | Before preview acceptance | Not Run |
| VAL-009 | Backup and restore | SPK-14 | Before risky migration/release | Not Run |
| VAL-010 | Release metadata | SPK-15 | Before release candidate finalization | Not Run |
| VAL-011 | Four visual references | Separate visual deliverable | Before affected screen implementation | Not Run |
| VAL-012 | Performance reference methodology | SPK-16 | Before dependent performance verification | Not Run |

## Additional investigations
SPK-06 [local checks](../evidence/M01-SPK-06-local.md) and [CI checks](../evidence/M01-SPK-06-ci.md) passed. SPK-08 lossless decimal transport, SPK-10 PDF/Cyrillic, SPK-11 demo cross-tab locking remain pending before dependent work.

## Outstanding contract and evidence reconciliation

| Area | Remaining work |
|---|---|
| Architecture | Search history and referrer exposure review, module aliases, query keys, error codes, env names, dependency pins. |
| Domain | Technical version encoding, signatures, error names and transport contracts. |
| Data | Exact DDL, RLS/grants, RPC signatures, profile initialization, DTOs, version representation, grouped monetary projection. |
| Design | Exact tokens, intermediate breakpoints, component APIs, dimensions, four visual references. |
| Testing | Coverage globs/scripts, browser/device matrix, unresolved substantive gate coverage and protected golden approval. Preserve historical labels under CR-0017. |
| Deployment | Provider experiments, risk follow-up evidence and historical runbook mapping. |
| Governance | Workstream approvals are recorded in the [baseline](engineering-baseline.md). The owner accepted [all 22 ADRs](../decisions/README.md). The owner accepted EB-001. The owner authorized SPK-04 and SPK-05. The owner accepted both results and all matrix versions at `12ddf63`. See the [W8 review](../evidence/M00-W8-review.md). |

Resolve from approved authority or obtain owner decision before freezing dependent contracts. No technical verification implied.

## W4 eligibility through 2026-12-21

The owner confirmed W3 completion and authorized W4. [Gate A evidence](../evidence/M00-W4-eligibility-review.md) records published plan capabilities and links to subsequent sandbox observations. The owner subsequently authorized the [SPK-03 experiment](../implementation/spikes/SPK-03.md) only in the public `dneprogall/quote-builder-w4-checks` sandbox. The separate public project repository is designated as `dneprogall/quote-builder`. No project publication, deployment or dependency adoption follows.

## W3 reconciliation outcomes on 2026-12-19

| ID | Open issue | Gate |
|---|---|---|
| W3-OI-01 | All 293 source dispositions have reviewed anchors or exclusions. | Resolved for W3. See W3-OI-02 for overlap handling. |
| W3-OI-02 | Classified 558 queue entries and reconciled compound clauses, historical parents and five exact wording groups. | Resolved for W3. Retain stable IDs. |
| W3-OI-03 | Reviewed ADR applicability and proposed verification by requirement. | Resolved for W3. ADRs accepted in W8. Execution remains pending. |
| W3-OI-04 | Secondary coverage and risk assessment recorded. Search privacy resolved under CR-0015. | W3 mapping resolved. Verify controls before applicable gates. |
| W3-OI-05 | REC-08 linked to DOC-033 and DOC-034. [CR-0001](CR-0001.md) establishes MIT and holder. Earlier AM-11 provenance remains unverified under CR-0013. | W3 mapping resolved. [W5 allocation](../implementation/requirement-allocation-review.md) reviewed. See the [W6 scenario record](../implementation/agent-dry-run.md) for dry-run evidence. |

The [W3 exit review](../evidence/M00-W3-exit-review.md) records the current documentation disposition. Earlier entries below are dated review history. They confer no approval or technical result.

## Earlier classification review

- W2-OI-02 remains resolved. All ten [journeys](../product/user-journeys.md) include core and recovery mappings. Detailed task acceptance remains pending.
- W3-OI-02: DOC-014–020 classified historical, IDs reserved; audit remaining metadata and replace affected source links.
- W3-OI-05: TASK-0005 and TASK-0006 are candidate review points. TASK-0011 now references DOC-035 and DOC-036.
- W3 exit remains blocked by existing open items.

## Local reconciliation on 2026-12-18

See the [decision and source review](../evidence/M00-W3-decision-review.md) for evidence and the [matrix](requirements-traceability.md) for 28 proposed additions. All prior IDs are preserved.

- W3-OI-01 — reviewed the eight REC decisions, twelve reconstructed AM topics and six deferred rows. Remaining source groups and historical provenance stay open.
- W3-OI-02 — reviewed four exact overlap groups. Seven reserved historical IDs now cite W2 snapshots. All 558 queue locators resolve against the original sources. Semantic classification remains incomplete.
- W3-OI-03 — proposed checks for ten journeys and the new entries. Full ADR and verification review remains pending.
- W3-OI-04 — mapped 18 current threat descriptions and 15 working IR entries to proposed checks. Historical identities, engineering risk details and ratings remain unverified.
- W3-OI-05 — the owner confirmed MIT License and copyright holder `dneprogall` on 2026-12-18. Historical reports predate that decision.

## Quote item contract review on 2026-12-18

[Source review](../evidence/M00-W3-quote-review.md) covers quote and financial rules plus the four entity definitions. The owner approved both [CR-0002](CR-0002.md) rules on 2026-12-18. Saved descriptions require non-whitespace content within the 500-character limit. Positions run consecutively from 1, preserving surviving IDs across edits. Verification remains pending.

The [item review](../evidence/M00-W3-item-review.md) also covers SRC-01 rows 057–066. The owner approved [CR-0003](CR-0003.md) on 2026-12-18. The copy retains saved content and pricing with fresh identities, new record metadata and recalculated totals. Verification remains pending.

The [duplication and source review](../evidence/M00-W3-duplication-review.md) covers SRC-01 rows 067–093 and the proposed trace for TASK-0101. The owner approved [CR-0004](CR-0004.md) on 2026-12-18. The draft change rounds unit prices and the active fixed discount, then recalculates and revalidates. No protected example changed.

The [currency and source review](../evidence/M00-W3-currency-review.md) traces the editor decision and remaining SRC-01 groups. The owner approved [CR-0005](CR-0005.md) on 2026-12-18. Round once per final monetary result. Real grouped queries, FX eligibility and parity checks remain pending.

The [portfolio review](../evidence/M00-W3-portfolio-review.md) covers all 200 SRC-02 rows. First-pass review now spans both original sources. The later search and source review below reconciles partial links. The owner approved [CR-0006](CR-0006.md) on 2026-12-18. The monthly chart uses the quoted amount KPI status set and UTC creation month with independent final rounding.

The [dashboard review](../evidence/M00-W3-dashboard-review.md) covers the monthly series and related queue evidence. The owner approved [CR-0007](CR-0007.md) on 2026-12-18 with a 30-day default. All six KPIs, both charts and recent five use the same UTC creation window. Runtime checks remain pending.

The [period and architecture review](../evidence/M00-W3-period-review.md) records the next 104 queue entries and calendar checks. The owner approved [CR-0008](CR-0008.md) on 2026-12-18. It resolves paths, list parameters, sorting, pagination and browser history. The earlier Stage 07 transcript remains unavailable.

The [navigation and contract review](../evidence/M00-W3-navigation-review.md) covers the next 99 queue entries. The owner approved [CR-0009](CR-0009.md) on 2026-12-18. Validation trims outer whitespace on a snapshot and both modes store cleared optional text as `null`.

The [text and design review](../evidence/M00-W3-text-review.md) covers 45 further queue entries. The owner approved [CR-0010](CR-0010.md) on 2026-12-18 for client and business contact email. Authentication remains unchanged.

The [contact and verification review](../evidence/M00-W3-contact-review.md) covers 46 testing entries. The owner approved [CR-0011](CR-0011.md) on 2026-12-18 for decimal entry and canonical values. Lossless transport remains gated by SPK-08.

The [decimal and queue review](../evidence/M00-W3-decimal-review.md) classifies the final 104 archived entries. All 558 now have a first disposition. W3-OI-02 remains open for atomicity and overlap. The owner approved [CR-0012](CR-0012.md) on 2026-12-18 for status changes and deletions. Runtime concurrency checks remain pending.

The [conflict and engineering risk review](../evidence/M00-W3-conflict-review.md) maps all 16 current engineering risk topics to candidate controls. Historical identifiers remain unverified. Current responsibility and assessment follow CR-0014. The owner approved [CR-0013](CR-0013.md) on 2026-12-18. Missing historical AM, TH and ER identifiers alone no longer prevent reconciliation when current evidence is independent.

The [provenance review](../evidence/M00-W3-provenance-review.md) records the 46 topic mappings and the limits of the evidence. The owner approved [CR-0014](CR-0014.md) on 2026-12-18. The [risk register](../deployment/risk-register.md) records 31 planned controls with unknown likelihood and explicit review points. No individual risk was accepted.

The [risk and source review](../evidence/M00-W3-risk-review.md) addresses 15 explicit partial links and 19 secondary rows. The owner approved [CR-0015](CR-0015.md) on 2026-12-18. It refines CR-0008 with opaque tab-local search references and recovery on unresolved links.

The [search and source review](../evidence/M00-W3-search-review.md) reconciles the 159 candidate rows and records the remaining verification gates. The owner approved [CR-0016](CR-0016.md) on 2026-12-18. Freshness uses elapsed time since validated retrieval. Display the effective date independently. VAL-004 and SPK-09 remain pending.

The [FX and ADR review](../evidence/M00-W3-fx-review.md) records 208 applicability dispositions. W3-OI-02 and W3-OI-03 still require atomicity and case review. The owner approved [CR-0017](CR-0017.md) on 2026-12-18. Historical identifiers remain unverified. No test or gate has been waived.

The [verification review](../evidence/M00-W3-verification-review.md) maps current PDF, smoke and gate checks and addresses 85 generic case-design placeholders. Other shared methods and compound requirements remain under review. The owner approved [CR-0018](CR-0018.md) on 2026-12-18. Public pages and demo share local choices. Private profiles retain independent settings.

The [preference and persistence review](../evidence/M00-W3-preference-review.md) covers the settings transitions and conditional database privileges. The owner approved [CR-0019](CR-0019.md) on 2026-12-19.

## Numbering review on 2026-12-19

The [numbering review](../evidence/M00-W3-numbering-review.md) covers manual comparison, allocation and 71 revised verification methods. The owner approved [CR-0020](CR-0020.md) on 2026-12-19.

## Filename and technical verification review on 2026-12-19

The [filename review](../evidence/M00-W3-filename-review.md) covers PDF naming, accessibility, quote search timing and 89 revised verification methods. The owner approved [CR-0021](CR-0021.md) on 2026-12-19.

## List matching and operational review on 2026-12-19

The [matching review](../evidence/M00-W3-list-matching-review.md) records 27 matching requirements, 155 revised methods and six ADR mapping changes. The owner approved [CR-0022](CR-0022.md) on 2026-12-19.

## Calendar and recovery review on 2026-12-19

The [calendar review](../evidence/M00-W3-calendar-review.md) records 15 date requirements and 38 backup and recovery controls. The owner approved [CR-0023](CR-0023.md) on 2026-12-19.

## List ordering and gate review on 2026-12-19

The [ordering review](../evidence/M00-W3-ordering-review.md) records 22 ordering requirements and 32 performance and gate controls. The owner approved [CR-0024](CR-0024.md) on 2026-12-19.

## Initial release and journey recovery review on 2026-12-19

The [initial release review](../evidence/M00-W3-initial-release-review.md) covers first-release field evidence, session and demo controls and ten journey recovery mappings. The owner approved [CR-0025](CR-0025.md) on 2026-12-19. DEM-033–054 trace confirmed reset, cross-tab changes and obsolete input. SPK-11 remains mandatory before dependent writes.
