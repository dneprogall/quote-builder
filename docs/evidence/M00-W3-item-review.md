---
id: EVID-M00-W3-ITEMS-20261218
title: Quote item decision and design and testing source review
type: evidence
status: Draft
scope: M00 / W3 / planning
---
# Item contract review on 2026-12-18

The owner accepted both [CR-0002](../governance/CR-0002.md) recommendations. The [matrix](../governance/requirements-traceability.md) records save validation separately from temporary editing and persisted order separately from physical transport order. No approval is inferred for normalization of nonempty input, new features or implementation.

| Boundary | Proposed verification for the accepted decisions |
|---|---|
| Editor and domain | Allow temporary empty input. Block saving a blank row as Draft or through Save & Export. Preserve the draft for correction. Check 500 and 501 characters. |
| Identity and order | Starting with A, B, C, move C first, delete A and insert D between C and B. Expect C at 1, D at 2 and B at 3. Retain the original IDs of B and C. |
| Mapping | A transport sequence of positions 3, 1, 2 restores as 1, 2, 3. Reject 0, 1, 2 and 1, 1, 3 and 1, 2, 4. Never silently repair invalid stored positions. |
| Local database and demo | Exercise both adapters with the same valid and invalid inputs. Inspect complete rollback in real local Supabase. Check demo state after a rejected write without assuming database transaction semantics. |
| Document | Compare saved identities and displayed order after reload, in HTML preview and in actual PDF output. Do not require internal UUIDs to be printed. |

## Source review

The following rows supplement the historical [original crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md). The [register](../governance/consolidation-register.md) retains the dispositions. Verification methods are proposals only.

| SRC-01 row | Current links | Review outcome |
|---|---|---|
| 057 | DS-011, DS-016, DS-018, [tokens](../design/design-tokens.md) L13–23 | Verify token families, including motion and breakpoints, before feature use. Exact values remain open. |
| 058 | DS-002, DS-004, DS-011, [catalog](../design/component-catalog.md) L15–28 | All named components from L101 have catalog entries, including both dialog variants. Require implemented behavior only when used. |
| 059 | DS-002, DS-003, DS-009, DS-012 | Inspect API documentation, stories, behavioral assertions, keyboard operation, accessible names and wrapper boundaries. |
| 060 | ARC-011, ARC-012, DS-013, DS-014 | Pair boundary checks with changed-feature review for raw controls, direct library imports, custom styling and duplicate primitives. |
| 061 | TST-026, TST-027, TST-036, [strategy](../testing/testing-strategy.md) L13–23 | Check domain and mapping cases, interactive component outcomes and controlled application failures separately from adapter integration. |
| 062 | TST-034, TST-048, TST-008 | Keep the signed-in browser flow and separate public demo smoke journey. Use synthetic local data. |
| 063 | SEC-031 through SEC-034, TST-028 through TST-030 | The current register requires real isolated local tests for two accounts and anonymous access. Include known foreign child IDs. |
| 064 | PDF-007, PDF-009, PDF-026, PDF-027, FIN-011, [PDF verification](../integrations/pdf-exporter.md) | Compare an independent expected document model with actual selectable Cyrillic and multipage output. File size alone cannot establish correctness. |
| 065 | TST-004 through TST-006, TST-037 through TST-046 | Keep per-module thresholds and both CI reports. Exact enforcement globs remain pending. |
| 066 | TST-026, TST-047 | Inspect direct outcome assertions. A page snapshot alone is insufficient. |

SRC-01 lines 23, 47 and 150 and the register's Stage 06–08 summary establish duplication but leave copy details open. [CR-0003](../governance/CR-0003.md) separates existing obligations from the proposed field treatment.

## Evidence scope

Planning review under [handoff step 3](../implementation/local-handoff.md) on macOS arm64. Git reported branch `master` at `918365067824cda2099e3a79430ed7edfa512cd3` with earlier W3 edits. Input matrix SHA-256 was `51a193546f80844924135f6c02661ab51eda345e4e98f1b621db0b731a204083`. The package manifest and historical evidence remain tied to their original revisions.

Checks use `git status --short --branch`, `git rev-parse HEAD`, `git diff --check` and Python standard-library inspection of the matrix prefix hash, ID uniqueness, source paths and line bounds, relative links, decision references and catalog names. These inspect documentation only. Application tests, DB integration, browser checks and artifact inspection remain Not Run. RED is inapplicable. No task status, baseline or release approval changed.

Passed on 2026-12-18. All 803 previous matrix entries retained their input prefix hash. All 814 IDs were unique and source locators resolved within file bounds. Relative links resolved in all 15 changed or untracked documents. All 33 component names were found in the catalog. Git reported no whitespace errors. W3 remains open.
