---
id: EVID-M00-W3-VERIFICATION-20261218
title: Verification attribution and observable checks
type: evidence
status: Draft
scope: M00 / W3 / PDF, production smoke, quality gates and verification specificity
---
# Verification attribution and observable checks

On 2026-12-18 the owner accepted [CR-0017](../governance/CR-0017.md). [DOC-065 through DOC-068](../governance/requirements-traceability.md) govern this review. Historical P01–P10, PST01–18, VG, FIR and CG references remain preserved. No individual historical correspondence was authenticated. No new ID stands for a historical number. Refer any later source discrepancy to change control.

The following tables identify the current checks by source, stable matrix ID, method and gate. Each cited matrix row supplies its own observation. An earlier applicable dependency gate still applies. Every runtime or release outcome in this review is **Not Run**.

## Actual PDF and export behavior

Sources are [manual verification](../testing/manual-verification.md) L30, [PDF feature](../product/features/pdf-export.md) L12, [exporter](../integrations/pdf-exporter.md) L13–22 and [coverage matrix](../testing/test-coverage-matrix.md) L25–28. Use synthetic documents. Validate renderer feasibility under SPK-10 before adoption. Run the relevant integration and artifact checks in M07 and repeat on the system revision at Gate C.

| IDs | Observable evidence | Gate |
|---|---|---|
| PDF-001, PDF-026, PDF-027 | Compare saved revision, live contacts, dates, ordered rows, notes, exact amounts and currency in preview and actual PDF. Record text and layout findings independently. | M07, C |
| PDF-002, PDF-005 through PDF-011 | Inspect nonempty files in both languages, page geometry, light output, selectable Cyrillic, continuation headers, 50-item layout, clipping and every demo page. | SPK-10 for renderer capability, M07, C |
| PDF-003, PDF-012 through PDF-017 | Delay or reject a dirty save, export a clean revision and fail rendering after success. Compare mutation count, saved revision and download behavior. | M07, C |
| PDF-018, PDF-019 | Exercise missing or invalid business details separately from ordinary saves and preview. | M07, C |
| PDF-020, PDF-021 | Inspect actual download names in both modes. Exact sanitization remains a contract detail. | M07, C |
| PDF-004, PDF-022 through PDF-025 | Inspect action inventory and generated content for excluded print, status, payment, logo and FX features. | M07, C |
| ARC-122, ARC-123, QG-001 | Record standard and 50-item timings under the approved VAL-012 method. | Before performance acceptance, C |

## Authorized release

Sources are [manual verification](../testing/manual-verification.md) L33 and [release process](../deployment/release-process.md) L27. TST-001 preserves the historical reference. REL-025 through REL-044 divide the current checklist into separately observable actions. The number of actions is independent of the size of the historical range.

| IDs | Evidence required | Gate |
|---|---|---|
| REL-010 through REL-020, TST-055 | Check exact revision, previous acceptance, owner authorization of scope and target, build, relevant backup, migration and DB checks and deployment evidence. | D, before smoke |
| REL-021, REL-025 through REL-031 | Verify synthetic demo-first sequence, landing, HTTPS, headers, direct links, application recovery and missing asset response. | D, after authorized deployment |
| REL-032 through REL-034 | Observe independent demo entry, synthetic edit and marked document download. | D, before private smoke |
| REL-035 through REL-043 | Observe synthetic registration, session, guards, business, client, quote, private PDF, dashboard and logout. | D, authorized synthetic scope only |
| REL-044, REL-022 through REL-024 | Match metadata and recorded outcomes to the authorized artifact. Verify smoke success before tagging and obtain separate owner acceptance. | D, release decision |
| TST-002, TST-003 | Review data provenance and stop on security, data or financial failure with sanitized evidence. | Throughout D |

## Quality gates

Sources are [quality gates](../testing/quality-gates.md) L13–32, [CI](../deployment/ci-cd.md) L13–18 and [register](../governance/consolidation-register.md) L440. The historical labels cannot establish that there are no additional obligations. Uncertain substantive coverage blocks the affected gate.

| IDs | Observable evidence | Gate |
|---|---|---|
| TST-050, AGT-036 through AGT-041 | Check non-applicability rationale and each missing, skipped, cancelled, failed, blocked or inconclusive mandatory outcome independently. | All gates |
| TST-051, DOC-027, DOC-054 | Review source reconciliation, baseline checklist, applicable validations, ADR acceptance, task dependencies, agent readiness and explicit owner decision. | A / M00 |
| TST-052, ARC-013, CI-015 through CI-017, CI-045 through CI-048 | Inspect actual pinned installation, lint, types, build, tests, import fixtures and real isolated local database CI. | B / M01 |
| CI-022 through CI-026, TST-056 through TST-058 | Verify aggregate failure for each mandatory job failure mode, including a missing result. | B and subsequent CI gates |
| TST-053, TST-024, TST-032, TST-033 | Compare authorized criteria with RED where applicable, checks, final diff, protected expectations and revision evidence. | Each task and milestone |
| TST-054, TST-028 through TST-031, REL-010 | Require full P0 regression, real RLS and contracts, finance, artifacts, browser, accessibility, performance, security and documentation results on the candidate. | C / M10 |
| TST-055, REL-010 through REL-044 | Apply the authorized release checks above. Preserve separate build, deployment, smoke, tag and acceptance evidence. | D / M11 |

## W3 reconciliation

Replaced the 85 remaining generic case-design placeholders with test scenarios or explicit metadata dispositions. Refined 21 PDF methods, four release checks and TST-001. Other repeated verification descriptions and compound parents still need review. W3-OI-02 and W3-OI-03 remain open.

ARC-037 at [state management](../architecture/state-management.md) L25 requires separation and reconciliation of public and account preferences. PRF-017 through PRF-020 define per-account persistence and defaults. DEM-003 preserves demo settings on reset. The precedence of existing local preferences on first sign-in and logout is unresolved. [CR-0018](../governance/CR-0018.md) proposes user-visible behavior only.

## Evidence

Planning review on macOS arm64, 2026-12-18, branch `master`, input revision `918365067824cda2099e3a79430ed7edfa512cd3` with earlier local W3 edits. Input matrix SHA-256 was `58c373155b9716a1a8b3ed0e5acf753a7f8408b3b62966ea385b56501057aeb8`. RED is inapplicable to documentation. No test expectation, gate, task state or baseline approval changed. No application, hosted service, release or CI operation was performed.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks confirmed 1,092 unique IDs and valid source locations, 24 new entries, report references and relative links across 69 local documents. The first partial checksum comparison was inconclusive. Reversing only the 111 verification descriptions and removing the appended section in memory reproduced the full input SHA-256 above. The reference scan initially read the hash algorithm name as a requirement ID. The corrected scan distinguishes that name from matrix references. The 85 generic case-design placeholders are gone. This does not establish full atomic coverage or execution.
