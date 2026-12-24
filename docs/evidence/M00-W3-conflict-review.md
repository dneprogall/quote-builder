---
id: EVID-M00-W3-CONFLICT-20261218
title: Mutation conflicts and engineering risk coverage
type: evidence
status: Draft
scope: M00 / W3 / mutation conflicts and historical references
---
# Mutation conflicts and engineering risk coverage on 2026-12-18

The owner approved [CR-0012](../governance/CR-0012.md). [DB-057 through DB-072](../governance/requirements-traceability.md) specify observable outcomes. Existing edit checks remain applicable. An action must carry the revision the user saw, even after a background refresh.

## Outcome review

| Starting condition | Observable result |
|---|---|
| Missing or foreign record | Identical unavailable response. No disclosure of existence, status or version. |
| Another edit committed before deletion | Stale request fails. Preserve user edits and require another confirmation based on reviewed current data. |
| Second tab selected the same status first | Stale request fails even though the status now matches. |
| Current revision and same status | Return the current quote without modifying the version or timestamps. |
| Current revision and different status | Change status and revision metadata only. A subsequent save from the old editor revision conflicts. |
| Client still current but a new quote references it | The reference restriction blocks deletion independently of the client version. |
| Matching quote deletion fails partway | Restore the complete aggregate. Confirm deletion only after the entire operation succeeds. |
| Response lost | Outcome remains unknown. Reconcile before another action. A missing record alone cannot prove who deleted it. |

Run shared behavior under TST-031. Real local tests must verify ownership, atomicity, rollback and reference races. Test demo conflict behavior across tabs subject to SPK-11. The storage mechanism, RPC signature, token encoding and exact error names remain technical decisions.

## Engineering risk topics

The [risk register](../deployment/risk-register.md) L33 lists 16 topics. These proposed control links extend the [18 threat and 15 infrastructure risk checks](M00-W3-decision-review.md). They use current wording without assigning historical numbers, ownership, likelihood, impact, status or risk acceptance.

| Topic | Control | Proposed review |
|---|---|---|
| context loss | AGENTS §3, DOC-010 | Compare required context and revision with the task references before work. |
| drift | DOC-002, DOC-012 | Trace a changed requirement to its authoritative document and downstream consumers. |
| scope | AGENTS §2, CI-014 | Compare the staged file set with authorized outcomes and exclusions. |
| abstraction | ARC-002 | Check that a simple feature does not introduce unnecessary layers. |
| conflicts | DOC-009, AGENTS §3 | Check competing authorities and hard dependencies before starting affected work. |
| false completion | AGT-036 through AGT-041 | Inspect each missing or unsuccessful mandatory outcome and verify it cannot pass. |
| test manipulation | TST-023, AGT-014, IR13 | Compare protected expectations and evidence with the approved revision. |
| finance regression | FIN-025, TST-016 | Compare independent intermediate values with calculation and persistence output. |
| demo divergence | TST-031, DB-057 through DB-072 | Compare stale, missing, unchanged and successful outcomes across adapters. |
| dependencies | CI-015 through CI-017 | Check action pins, exact runtime and frozen installation against approved versions. |
| documentation | DOC-010, DOC-012, DOC-013 | Resolve IDs, owner decisions and canonical references without assigning invented dates. |
| debt | AGENTS §9, AGT-040 | Check that unresolved mandatory work remains visible at its gate. This does not define debt prioritization. |
| fragmentation | ARC-004, DOC-012 | Compare cross-feature imports and duplicate rule locations with their public interfaces and canonical homes. |
| debugging loops | AGT-013, AGENTS §10 | Inspect the root-cause review after three unsuccessful corrections. |
| session context loss | AGENTS §10, DOC-033, DOC-034 | Revalidate handoff assumptions against the branch, actual tree and task index. |
| premature release | REL-013 through REL-015 | Match owner approval with candidate, scope and target before release. |

## Provenance review

The [historical crosswalk](M00-W3-source-corrections/SOURCE-CROSSWALK.md) describes reconstructed AM labels. [CR-0001](../governance/CR-0001.md) establishes the current MIT decision. The [threat model](../architecture/threat-model.md) L13 explicitly qualifies its numbering. Only the risk register supplies a compact engineering topic list. No new evidence authenticates an earlier numbering scheme.

Local planning on macOS arm64, branch `master`, HEAD `918365067824cda2099e3a79430ed7edfa512cd3`, with earlier local W3 edits. Input matrix SHA-256 was `f03ca13fcac988cac084d1a85b7be989dc008b6032ea285e3be0bbe9c000d6a8`.

On 2026-12-18, `git log`, `git branch --list` and `git tag --list` showed a single initial commit on master and no tags. A case-insensitive `git grep` of HEAD Markdown for standalone TH or ER prefixes with an optional space, underscore or hyphen followed by two digits from 00 through 19 found only the two range descriptions. The equivalent AM-11 search found eight files comprising reviews, crosswalk, open items and handoff. No original decision transcript was identified. This result is limited to the repository. It cannot rule out records elsewhere.

The [proposed provenance decision](../governance/CR-0013.md) concerns only how to record those gaps. No historical record was rewritten. No application code, runtime RED, protected test, real database, demo, CI or experiment was run. EB-001 remains pending.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks verified 982 unique matrix IDs and source locations, the unchanged 966-entry prefix, 16 new locators, seven contract documents, links across 49 local files, all 16 risk topics in register order and the two historical file counts. The initial link scan misread a search expression as Markdown, so the description now uses words. The initial control scan mistook the hash algorithm for an ID, so it checks the outcome and risk sections separately from provenance. No protected expectations changed.
