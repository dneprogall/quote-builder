---
id: EVID-M00-W3-ORDERING-20261219
title: List ordering and performance evidence review
type: evidence
status: Draft
scope: M00 / W3 / CR-0023 and verification gates
---
# List ordering and performance evidence review

The owner accepted [CR-0023](../governance/CR-0023.md) on 2026-12-19. The client and quote specifications, routing and data access contract now reference the same comparison rules. Existing default keys, URL parameters and page size remain applicable. The [matrix](../governance/requirements-traceability.md) retains CLT-022, QTE-047 and NAV-015 with refined methods.

| Anchors | Separate observations planned |
|---|---|
| NAV-068–079 | Compare both adapters and locales with case-equivalent names, different scripts, е/ё/ж, punctuation, internal spaces, accents, prefixes and a linked client rename. |
| NAV-080–085 | Use QT-2, QT-02, QT-10, QT-9999 and QT-10000 plus long integer runs. Verify the distinction between ordering, spelling, uniqueness and literal matching. |
| NAV-086–089 | Reverse primary comparison only. In a company sort keep absent companies last. Put equal keys across the page boundary and compare the ascending ID tie-break in both directions. |
| NAV-015, NAV-063–067 | Apply owner scope, search and filters, then ordering, then the page slice. For 21 matches with two equal keys at positions 20 and 21, check concatenated IDs for omissions and duplicates. |

ADR-0003 concerns selected list state, ADR-0007 concerns adapter equivalence and ADR-0005 applies to uniqueness. The comparison rules themselves derive from the owner. No indexing or database implementation decision was made.

## Gate traceability

| Existing source | Separate controls |
|---|---|
| ARC-055–056, QG-001–002 | ARC-135–141 separate VAL-012 conditions and method. ARC-142 protects the field/lab distinction. ARC-143–147 separate revision, build, environment, raw results and limitations. |
| ARC-116–123 | ARC-148–150 require the production build, regression review and protection against hiding failures by threshold changes. [CR-0024](../governance/CR-0024.md) asks how to handle missing field observations for the first release. |
| AGT-036–042, TST-050 | QG-003–010 distinguish earliest gate, mandatory scope, severity handling and missing coverage. No review label can turn a missing mandatory check into a pass. |
| CI-004–014, TST-024, REL-012 | QG-011–017 separate working tree, commit correspondence, invalidation, evidence-only changes, final CI, owner review and actual integration. QG-018 covers deployment serialization. |

These controls trace existing [quality gates](../testing/quality-gates.md) and [performance rules](../architecture/performance.md). No protected gate, test, threshold or release procedure changed.

## Local documentation evidence

2026-12-19, Darwin arm64, Python 3.14.3, master at `918365067824cda2099e3a79430ed7edfa512cd3` with prior W3 edits. Used `git status -sb`, `git rev-parse HEAD`, `git diff --check` and inline `python3` inspections. Checked Markdown file destinations and trailing whitespace across changes from `git ls-files -m -o --exclude-standard docs`. Structural checks passed for 1,303 distinct seven-column rows, 54 added IDs, source line bounds, named ADR destinations and the four CR-0023 specification links. The SHA-256 of newline-joined Python list representations of the first 1,249 rows excluding verification column six remained `689fcbd736af2f050c254b633c8d7f1330c55ef757a43d1a75f7611eb8ac8f52`.

No runtime, performance, database, browser or deployment checks were run. W3-OI-02 and W3-OI-03 remain open for semantic reconciliation including first-release evidence. No task, baseline or release acceptance.
