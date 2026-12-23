---
id: EVID-M00-W3-INITIAL-RELEASE-20261219
title: Initial release evidence and journey recovery review
type: evidence
status: Draft
scope: M00 / W3 / CR-0024, demo and session controls
---
# Initial release evidence and journey recovery review

The owner accepted [CR-0024](../governance/CR-0024.md) on 2026-12-19. The [performance specification](../architecture/performance.md), [quality gates](../testing/quality-gates.md) and [release process](../deployment/release-process.md) now distinguish field data availability from mandatory local measurements. The [matrix](../governance/requirements-traceability.md) retains ARC-116–123 thresholds. ADR-0021 separates evidence types and ADR-0019 identifies the candidate release context. No field data collection is authorized.

## Expected decisions for future verification

| Candidate evidence | Required disposition |
|---|---|
| First Gate C or D with no representative observations and otherwise complete evidence | QG-019–023 require Not Run for absent observations and a disclosed reason. Absence alone does not block or grant acceptance. |
| Insufficient sample for a single metric | QG-022 requires Inconclusive for that metric. Report other valid observations independently under QG-030. |
| Favorable lab measurements alone | QG-024 and ARC-142 prevent any claim of observed field p75. |
| Unapproved method, missing optimized candidate measurements, missing review or failed budget | QG-025–029 keep clearance blocked even at first release. |
| Observed field breach | QG-031 requires an owner decision before clearance. |
| Subsequent release | QG-032 requires reassessment. QG-033 and INF-021 retain the P0 telemetry restriction. |

## Journey and adapter review

[User journeys](../product/user-journeys.md) now link each of UJ-001–010 to failure and recovery observations under PRD-007. The cases complement existing core paths. Task-specific acceptance and execution remain downstream.

| Existing anchors | Separate observations |
|---|---|
| DEM-001–002, ARC-100 | DEM-009–018 separate storage isolation, backend independence, seed counts, currency set, relative dates and migration scope. |
| QTE-013, ARC-047, DEM-003–004 | DEM-019–032 separate aggregate validation, delayed confirmation, storage failure, locking evidence, reset effects and visible recovery. [CR-0025](../governance/CR-0025.md) remains a proposal for obsolete drafts. |
| AUT-004–005, ARC-039, ARC-046 | AUT-019–028 separate account email, repeated profile initialization, invalid or expired sessions, late results, public entry and localized errors. Exact initialization and reauthentication mechanisms remain open. |

## Local documentation evidence

2026-12-19, Darwin arm64, Python 3.14.3, master at `918365067824cda2099e3a79430ed7edfa512cd3` with earlier W3 edits. Used `git status -sb`, `git rev-parse HEAD`, `git diff --check` and inline `python3` inspections. Checked relative Markdown destinations and trailing whitespace for files from `git ls-files -m -o --exclude-standard docs`. Structural checks passed for 1,352 unique seven-column records, 49 additional IDs, source bounds, named ADR destinations, ten journey recovery rows and their matrix references. The SHA-256 of newline-joined Python list representations of the first 1,303 rows excluding verification column six remained `eed6a1fe9521ebab165e28903edde4c409ec8b8357b758c4af4d60c288f583da`.

All performance scenarios above are proposed checks. VAL-012, SPK-11, real local integration, browser verification and release checks are Not Run. No commit or baseline acceptance. W3-OI-02 and W3-OI-03 remain open.
