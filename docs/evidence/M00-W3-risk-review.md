---
id: EVID-M00-W3-RISK-20261218
title: Risk assessment and remaining partial source links
type: evidence
status: Draft
scope: M00 / W3 / CR-0014, source links and secondary coverage
---
# Risk assessment and remaining partial source links

On 2026-12-18 the owner accepted [CR-0014](../governance/CR-0014.md). The [risk register](../deployment/risk-register.md) holds the assessment. [DOC-044 through DOC-053](../governance/requirements-traceability.md) trace the method. Every entry identifies a scenario, consequence, impact, evidence gap and review point. The project owner decides treatment. The controls are planned. This review establishes neither effectiveness nor residual risk acceptance.

No dated operating history or sufficiently tested control evidence supports likelihood estimates for these scenarios. Unknown remains distinct from low. A high impact describes the consequence if the stated scenario occurs. No incident is asserted. The same event can affect both the engineering process and infrastructure, so the 31 entries do not represent independent events.

## Explicit partial source links

The first group uses the [archived original crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md) and the second uses the subsequent [portfolio review](M00-W3-portfolio-review.md). Numbers are source row IDs. Existing candidate links are retained as historical evidence. These dispositions establish current trace targets, not completed implementation checks.

| Source row | Current targets and verification boundary |
|---|---|
| SRC-01-ROW-004 | TST-027, TST-035 and TST-036. Inspect behavior-bearing exports and applicable failure paths. Only trivial types and barrels are exempt. |
| SRC-01-ROW-006 | DB-073, DB-047, DB-048, DB-050, ARC-051, INF-017 and INF-023. Review reproducible local setup independently of migrations, isolation and budget. |
| SRC-01-ROW-007 | PRD-003 and PRD-047. Distinguish a deferred P1 item from an exclusion requiring changed authority. |
| SRC-01-ROW-008 | SEC-004, SEC-009, SEC-031 through SEC-037, DB-047 and DB-048. Inspect policies and grants on every owned relation and test separate users against real local storage. |
| SRC-01-ROW-009 | PRD-002, DEM-001, DEM-002, DEM-008 and ARC-038. Inspect the indicator throughout demo navigation separately from seed counts and runtime isolation. |
| SRC-01-ROW-024 | QTE-002 and QTE-012. Exercise the full status set without mail delivery. |
| SRC-01-ROW-028 | PDF-026, PDF-027 and PRD-014. Check field order and omissions in the actual artifact as well as preview. Exclude uploads. |
| SRC-01-ROW-035 | QTE-053 and QTE-054. Remove issue date or currency separately after applying defaults and verify requiredness. |
| SRC-01-ROW-036 | QTE-055 through QTE-057, QTE-080 through QTE-093 and FX-013. Check precision loss after confirmation and no conversion of saved quote values. |
| SRC-01-ROW-037 | QTE-018, QTE-094, DB-038 and DB-039. Verify concurrent uniqueness without a contiguous sequence assumption. |
| SRC-01-ROW-038 | QTE-095 and ARC-075. A manual Sent transition cannot claim that mail was sent. |
| SRC-02-ROW-121 | ARC-132 and ARC-084. Review the boundary between orchestration and rendering independent of component naming. |
| SRC-02-ROW-125 | ARC-133, ARC-003 and TST-027. Assess actual reuse and test shared behavior before extraction. |
| SRC-02-ROW-172 | UX-025, UX-022 and AGT-008. Check visual baseline approvals separately from VAL-011 references. |
| SRC-02-ROW-287 | PRD-048 and PRD-008. TASK-0160 requires portfolio evidence before claiming actual distinctness. No other application is added to P0. |

## Secondary coverage

Physical lines in the [secondary crosswalk](M00-W3-source-corrections/SECONDARY-SPEC-CROSSWALK.md) identify all 19 rows. The [provenance review](M00-W3-provenance-review.md) records the named mappings under CR-0013. The following review supersedes the partial coverage descriptions for traceability only.

| Lines | Current disposition |
|---|---|
| 7–9 | Use SEC-031 through SEC-037 for real isolation, DB-057 through DB-072 for mutations, SEC-009 for safe rendering and AUT-014 for redirects. Verify server denial independently of route guards. |
| 10 | Apply SEC-012 through SEC-014 to cache cleanup, SEC-038 to supported scanning and ARC-022 to sanitized logs. The [search proposal](../governance/CR-0015.md) records a pending navigation decision under NAV-022. |
| 11–13 | Retain CI-015, CI-017 and CI-029 through CI-034 for PR and dependency controls. Verify ARC-026, ARC-032, FX-013, BAK-015 and INF-003 against preview isolation, malformed rates, restore and outage scenarios separately. |
| 14 | DB-027 and DB-028 cover identity. DB-030 and DB-031 check structure and ranges. ARC-027 preserves the residual frontend trust limitation. DB-032, ARC-122 and ARC-123 bound item count and PDF performance. |
| 15–17 | All 15 IR controls and all 16 engineering topics now have named follow-up evidence. INF-027 retains quarterly terms review. BAK-020 and SEC-038 supplement custody and leakage controls. Unknown likelihood remains explicit. |
| 18 | ARC-011 and DS-009 cover exclusive use of design-system controls. UX-006 through UX-013 and A11Y-009 cover responsive and accessibility checks. |
| 19 | SEC-004, SEC-009, SEC-014, DB-047 and TST-028 through TST-030 require secure rendering, isolation and an actual local database. |
| 20 | TST-027, TST-015 and TST-037 through TST-046 separate behavioral coverage, independent expectations and branch thresholds. Exact enforcement remains downstream. |
| 21 | ARC-116 through ARC-123 trace eight targets. ARC-125 and ARC-128 through ARC-130 address stale work, loading, pagination and rendering. PRD-009 covers images and DSH-003 covers aggregate ownership. ARC-055 through ARC-057 retain measurement conditions and telemetry limits. VAL-012 remains open. |
| 22 | INF-017 and INF-023 through INF-025 preserve budget, hosted count, backend and hosting constraints pending eligibility checks. |
| 23–24 | AUT-011, AUT-012, DEM-007, FX-002, FX-003, PDF-001, INF-003, BAK-001 and INF-021 identify limitations to disclose. Do not imply recovery, uptime or immutable document snapshots. |
| 25 | PRD-010 and PRD-015 through PRD-018 separate shared onboarding, payments, invoices, tax and offline exclusions. ARC-027 documents calculation trust. |

## Evidence

Planning review on macOS arm64, branch `master`, HEAD `918365067824cda2099e3a79430ed7edfa512cd3` with earlier local W3 edits. Input matrix SHA-256 was `1f7c62b79fb83bda5256edac8b9691ce3dcc26db833453b68eccbadccc4db860`. No runtime RED, database, browser, provider validation, protected fixture change, commit or baseline acceptance. Task allocation and control verification remain separate from mapping.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks confirmed 1,010 unique matrix IDs and source locations, the unchanged 991-entry prefix, relative links across 56 local documents, 31 complete assessment rows and related names, 15 partial source links and 19 secondary rows. Impact counts were 22 high, eight medium and one low. The first reference check incorrectly looked for VAL-011 in the requirement matrix. Validation IDs were then checked against the validation register and requirement IDs against the matrix. No protected expectation changed.
