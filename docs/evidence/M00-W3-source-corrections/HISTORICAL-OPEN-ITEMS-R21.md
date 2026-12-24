# Current disposition update — R21

Line discount rounding operand: **Resolved by explicit owner decision** (option A, rounded gross). FIN-044 applies. Golden approval and storage/transport verification remain open. Historical reports below are retained as evidence.

# Current disposition update — W2-OI-01

W2-OI-01: **Resolved by explicit owner decision**: Total Paid Amount. Historical entries below are retained as evidence and do not override this disposition. W2-OI-02 and other open items are unchanged.

---
id: SPEC-DOC-OPEN
title: Open Items
type: governance
status: Draft
scope: QuoteBuilder
---
# Open Items

All items below remain open. No experiment or owner resolution is implied. Earliest applicable gate takes precedence; exact dependencies will be established in W5.

## Validation register
| ID | Objective | Investigation | Latest permissible gate | Result |
|---|---|---|---|---|
| VAL-001 | Supabase Free eligibility | SPK-01 | Before hosted adoption | Not Run |
| VAL-002 | Cloudflare Pages Free eligibility | SPK-02 | Before hosting adoption | Not Run |
| VAL-003 | GitHub Free controls | SPK-03 | Before relying on repository controls | Not Run |
| VAL-004 | All 90 directed FX pairs | SPK-09 | Before FX adoption | Not Run |
| VAL-005 | Runtime and dependency compatibility | SPK-04/05 | Before dependency adoption | Not Run |
| VAL-006 | Secure password change | SPK-07 | Before auth implementation dependent on it | Not Run |
| VAL-007 | SPA deep links and missing asset 404 | SPK-12 | Before hosting behavior acceptance | Not Run |
| VAL-008 | Preview noindex and isolation | SPK-13 | Before preview acceptance | Not Run |
| VAL-009 | Backup and restore | SPK-14 | Before risky migration/release | Not Run |
| VAL-010 | Release metadata | SPK-15 | Before release candidate finalization | Not Run |
| VAL-011 | Four visual references | Separate visual deliverable | Before affected screen implementation | Not Run |
| VAL-012 | Performance reference methodology | SPK-16 | Before dependent performance verification | Not Run |

## Additional investigations
SPK-06 local Supabase CI, SPK-08 lossless decimal transport, SPK-10 PDF/Cyrillic, SPK-11 demo cross-tab locking remain pending before dependent work.

## Outstanding drafting and reconciliation items
W2-OI-01: sixth dashboard KPI. W2-OI-02: historical journey mapping. Owner or historical evidence required; no invented definitions.

### M00-W2-architecture.zip

# M00-W2-B02 — Architecture Review

Seven draft specifications prepared. Inputs: existing consolidation-register.md, all 16 W2-B01 product specifications and available approved decision context. No historical transcript audit or technical experiment performed.

## Open items
- W2-OI-01/02 retained from B01 (sixth KPI and historical journey mapping).
- Route literals, parameter names, default sorts and history behavior require Stage 07 reconciliation; working route notation is not a new approved contract.
- Exact module paths, import aliases, query keys, error code enum, environment variable names and dependency versions are not frozen here; resolve from approved decisions or authorized task-local design before dependent work.
- Atomic requirement IDs, ADR mapping and full cross-document review pending W3; VAL-001–012 remain open.
- Source consolidation register retains its original draft metadata despite owner acceptance in conversation; reconcile status in final package, not silently rewrite this input.

## Verification scope
Seven files and YAML metadata checked; archive CRC checked; relative links checked against architecture and product directories. No Git, application, dependency, provider or local Mac changes. No EB-001 acceptance claimed.


### M00-W2-data-integrations.zip

# W2-B04 Review Report

Status: Draft; owner acceptance pending. Nine specifications created. Consolidation register and relevant B01–B03 documents inspected. YAML parsed and relative Markdown links checked against combined package directories. No SQL, provider, browser or runtime tests performed. Historical audit and atomic traceability pending.

## Open items
- Exact DDL, RLS policies, grants, function signatures, profile initialization, DTOs, error codes and version representation.
- Raw decimal transport and maximum magnitude verification (SPK-08); position base, description requiredness, normalization, duplication fields, currency change and FX rounding from B03.
- W2-OI-01 sixth KPI, W2-OI-02 journey mapping; all VAL-001–012 remain open.
- Secure password change, Web Locks, all 90 FX pairs and PDF rendering require experiments.
- Proposed logical names, text projection candidate, grouped monetary projection and privilege implementation guidance are drafting choices, not new approved contracts. Resolve before freezing dependent tests.
- No source files, local Mac workspace, Git or cloud resources changed. No independent full historical audit.


### M00-W2-deployment.zip

# W2-B07 Review

Draft working package. 18 specifications/runbooks created. YAML parsed; relative links checked against mounted packages. Missing links: []. Consolidation register, relevant original source excerpts and configuration/quality gates inspected. Full historical audit and all provider/CI/deployment experiments pending. Runbook filenames and threat inventory are provisional; historical mapping pending. No production access, Git changes or application implementation.


### M00-W2-design.zip

# W2-B05 Review

Eight design specifications created. Consolidation register, original MVP design contract, relevant product feature files and architecture routing were inspected. YAML parsed and relative links in new documents resolved against combined package directories. Historical Stage 08 verbatim audit remains pending. No visual mockups, UI, automated accessibility checks or browser tests executed. VAL-011 remains pending. Exact palette/token values, intermediate breakpoints, compact navigation, component API variants, visual dimensions and dashboard sixth KPI remain unresolved. Accessibility numerical criteria are WCAG 2.2 AA elaboration, not a new product scope. Logical token names and provisional IDs are drafting choices. Existing artifacts unchanged; no Git or hosted actions. Owner acceptance pending.


### M00-W2-domain.zip

# W2-B03 Review

Status: Draft, owner acceptance pending.

Reopened mounted consolidation register, original MVP source and relevant W2-B01/B02 documents. Four specifications created; YAML parsed and relative Markdown links checked against combined groups. Decimal examples F01–F04 independently checked with Python Decimal; F08 maximum computed independently. This is documentation verification, not engine testing.

Open items: historical Stage 06 rounding operand confirmation; lexical normalization, line description requiredness and position base; duplication copy semantics; currency-change field matrix; FX aggregation rounding; version/delete/status and transport contracts. W2-OI-01/02 and all VAL items remain open. These are review observations, not new approved requirements or validation IDs. Candidate golden examples require owner review before protected tests. No historical verbatim audit, implementation, Git or provider validation performed.


### M00-W2-product.zip

# M00-W2 — Product documentation review

Draft batch for owner review; 16 product documents. No repository changes.

Sources: approved consolidation-register.md and available approved decision context. Original source snapshots were fully reviewed in W1. No independent transcript audit in this batch.

Open: exact sixth dashboard KPI; J/UJ historical mapping; atomic requirement IDs and traceability; exact route and data contracts in later groups; all VAL-001–012 remain pending. Document IDs are provisional spec identifiers, not atomic requirements. No technical verification or EB-001 acceptance claimed.


### M00-W2-testing.zip

# W2-B06 Review Report

Status: Draft; owner acceptance pending.

Six specifications created. YAML parsed and relative links checked against available B01–B06 directories. Original source testing sections, consolidation register, financial calculations, database functions, accessibility and product NFR inspected. No application tests, CI, provider checks or historical decision audit executed.

Open: exact coverage globs, scripts, browser/device matrix, historical VG/FIR/CG/P01–P10/PST identifiers, protected golden approval, VAL-005/012 and all prior validations and questions. Group-level matrix is not atomic W3 traceability. Document IDs and grouping provisional. No changes to previous artifacts or local Mac/Git/cloud.


## Resolution protocol
Record evidence, affected scope, owner decision where required, revision and downstream dependencies. Use Passed/Failed/Not Run/Blocked/Inconclusive/Not Applicable for verification; candidate outcome Validated/Rejected/Inconclusive/Blocked is separate. Investigation completion does not imply candidate adoption. Do not close items on the basis of this register alone.

## W3 reconciliation blockers (R13)

| ID | Open issue | Gate |
|---|---|---|
| W3-OI-01 | Complete source crosswalk for 293 dispositions and historical AM audit | W3 exit |
| W3-OI-02 | Semantic atomicity, overlap and remaining queue review | W3 exit |
| W3-OI-03 | Requirement-level ADR applicability and verification specificity | W3 exit |
| W3-OI-04 | Secondary specification partial mappings and historical threat/risk IDs | W3 exit |
| W3-OI-05 | REC-08 and MIT trace gaps; reconcile approved authority | Before W3 exit |

All remain open. See SECONDARY-SPEC-CROSSWALK.md and DUPLICATE-CANDIDATES.md in the review package. No validation result changed.
