---
id: EVID-M00-W3-QUOTE-20261218
title: Quote and persistence source review
type: evidence
status: Draft
scope: M00 / W3 / planning
---
# Quote and persistence source review

On 2026-12-18 the planning review resumed at [handoff step 3](../implementation/local-handoff.md). The owner confirmed MIT and the exact holder in [CR-0001](../governance/CR-0001.md). [TASK-0011](../implementation/tasks/M01/TASK-0011.md) now links to that decision. No task status changed.

## Source dispositions

Row numbers below refer to SRC-01 in the [original crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md). The [register](../governance/consolidation-register.md) controls disposition. This review supplements the historical candidate links using the [current matrix](../governance/requirements-traceability.md).

| Row | Source line | Reviewed trace and remaining limits |
|---|---|---|
| 023 | 46 | QTE-045 through QTE-050 and DB-023 cover search, filters, sorting, pagination and URL state. Multi-currency total sorting remains disallowed. Exact URL literals and defaults remain open. |
| 024 | 47 | QTE-002 already excludes email delivery. QTE-006 through QTE-012 cover operations and statuses. QTE-058 and QTE-059 distinguish creation defaults from subsequent manual transitions. |
| 025 | 48 | QTE-018 through QTE-032 and QTE-037 through QTE-038 cover fields. QTE-053 and QTE-054 distinguish required values from defaults. Description policy remains open. |
| 026 | 49 | QTE-029, QTE-030, QTE-033 through QTE-036 and QTE-060 connect accessible controls to stable saved order. |
| 027 | 50 | QTE-013 through QTE-017, QTE-039, QTE-040 and PRD-001 cover save, newer edits, navigation and validation. Delay completion while changing a draft to detect data loss. |
| 028 | 51 | PDF-001, PDF-003 through PDF-017, PDF-026, PDF-027 and PRD-014 cover preview, document content, orchestration and upload exclusion. Check item order in both outputs. |
| 032 | 59 | FIN-002 and FIN-014 distinguish the arithmetic restriction from the selected library. Adoption remains gated by VAL-005. |
| 033 | 60 | FIN-015, FIN-016, FIN-027 through FIN-029 and DB-009 through DB-010 cover decimal strings, storage, precision and readback. SPK-08 remains pending. |
| 034 | 61 | FIN-042 through FIN-053 specify calculation order, including the confirmed rounded gross in FIN-044. FIN-011 covers downstream parity. No golden approval inferred. |
| 035 | 62 | FIN-008, FIN-030 through FIN-041, QTE-023, QTE-025, QTE-028, QTE-053 and QTE-054 cover required fields, dates and bounds. Check missing values separately from unsupported values. |
| 036 | 63 | QTE-055 through QTE-057 separate the warning, rounding and revalidation from FX-006 through FX-008 and FX-013. Exact affected fields and aggregate FX rounding remain open. |
| 051 | 87 | PRF-021, PRF-004 through PRF-007 and PRF-010 through PRF-020 cover profile identity, preferences, version conflicts and fields. Compare auth identity with the profile key. |
| 052 | 88 | CLT-005 through CLT-013 cover ownership, required email, optional details, UUID, timestamps and version. The amended email requirement takes precedence over the original optional marker. |
| 053 | 89 | QTE-012, QTE-022, DB-026, DB-035 and DB-036 cover Paid, title, persisted totals and versioning. DOC-007 concerns metadata and cannot establish entity fields. |
| 054 | 90 | QTE-029 through QTE-032, DB-046, DB-049, DB-052 and DB-053 cover item identity, fields, ordering and parent ownership. See [CR-0002](../governance/CR-0002.md) for unresolved choices. |
| 055 | 91 | DB-026, DB-019, ARC-027 and architecture overview L38 establish saved totals, structural validation and residual frontend trust. Do not claim independent database arithmetic. |
| 056 | 92–93 | DB-014, DB-023, DB-026, DB-043 through DB-049 and SEC-031 through SEC-037 connect parent access, foreign keys, cascade, RLS, grants and rollback. Index definitions and real local evidence remain pending. |

## Maximum-value arithmetic

Independent integer check of the existing F08 example in [financial calculations](../domain/financial-calculations.md), using Python 3.14.3 on macOS arm64.

```sh
python3 -c 'a=999999*999999999; print(a,a*50,a*100,10**17-1-a*100)'
```

The gross per line is 999998999000001. Fifty lines yield 49999949950000050 before tax. With 100% tax the total is 99999899900000100, matching FIN-009. The planned NUMERIC(20,3) has 17 integer places. The difference to its largest whole number is 100099999899. This checks magnitude only. SPK-08, database validation before coercion, RPC round trips, independent golden approval and engine verification remain pending.

## Review evidence

The input differed from the prior session. Git now reports branch `master` at `918365067824cda2099e3a79430ed7edfa512cd3`. At entry, `git status --short --branch` showed local edits to open items and the matrix plus the untracked W3 decision review. Before this pass, SHA-256 values for the matrix and open items were `07d1ea057d76a8f3d88d99e030afebfb2baef4c29d997d908fed0012a6c0a537` and `fff238d7d61c7c62e37b46cbc9894e81f335bf8f2bd771fdf53e9a87ed75b96f`. The previous 790 IDs and all seven historical references were retained.

The [previous structural check](M00-W3-decision-review.md) applies to its own revision. This pass adds 13 matrix entries and updates TASK-0011. Check the new decision links, source lines, original ID retention and working diff separately. No commit, application execution, protected fixture edit or baseline acceptance. W3 remains open.
