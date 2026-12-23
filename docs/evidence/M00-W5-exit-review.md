---
id: EVID-M00-W5-EXIT-20261221
title: W5 task allocation and dependency review
type: evidence
status: Draft
scope: M00 / W5 / TASK-0005 planning
---
# W5 task allocation and dependency review

The owner confirmed W4 completion and authorized W5 planning on 2026-12-21. The planning deliverables are ready for owner review. EB-001 and task authorization remain pending. No application changes, hosted operations or resource adoption took place in W5.

## Review basis

Local master started clean at `f398b2f5c043ccd6d28d7901fe305fd1b59c2339` on Darwin arm64 with Git 2.31.1 and Python 3.14.3. Applied [AGENTS](../../AGENTS.md), the [handoff](../implementation/local-handoff.md), [documentation policy](../governance/documentation-policy.md), [W3 review](M00-W3-exit-review.md), [W4 evidence](M00-W4-eligibility-review.md), [quality gates](../testing/quality-gates.md) and the [matrix](../governance/requirements-traceability.md). The [preliminary report](M00-W5-preliminary/REVIEW.md) describes the earlier 762-ID snapshot. It stays historical.

## Planning decisions for review

- The [index](../implementation/task-index.md) preserves all IDs, outcomes, milestone assignments, spike references and Planned statuses. W1–W4 owner confirmations support the corresponding documentation reviews. They do not supply formal task completion evidence. W5 supplies a candidate inventory for TASK-0005. W6–W8 remain outside this review.
- Nine proposed type corrections follow the deliverable. TASK-0019 creates CI configuration, TASK-0110 renders preview and TASK-0121 implements aggregate contracts. TASK-0140, TASK-0151, TASK-0156, TASK-0158 and TASK-0159 verify controls, eligibility or release decisions. TASK-0160 records portfolio documentation. Only the owner may accept a release. Technical and production permissions remain separate.
- The [allocation](../implementation/requirement-allocation-review.md) uses each source obligation and verification method to select delivery or review tasks. For example, QTE-080–093 cover currency changes, QTE-091 also reaches save and export, and QTE-130–131 reach preview and artifact checks. DB-047–048 apply to the creating migrations as well as the policy audit. DEM-033–054 span reset and isolation. FX presentation in editor and details belongs to TASK-0120 after those views exist. The English case study and synthetic README evidence must exist before Gate C, so TASK-0137 prepares them and TASK-0160 records final portfolio evidence.
- The [graph](../implementation/dependency-graph.md) replaces 88 of the 159 adjacent links and retains 71 adjacent inputs. Other direct inputs include branches that join at milestones. In particular TASK-0081 supplies the contract for TASK-0078, so numeric order cannot be used as an execution queue. TASK-0154 can be brought forward for a risky operation and must be repeated when its evidence becomes stale.
- The [integration register](../implementation/integration-register.md) associates provider, database, feature and release boundaries with observable failure and recovery evidence. The twelve M01 specifications now refer to the central graph and allocation. Their original context IDs, objectives, exclusions and verification obligations are preserved. Full readiness assessment remains W7.

## Verification on the W5 working tree

Used `git status -sb`, `git rev-parse HEAD`, `git show` against the starting revision, `git diff --check`, `git diff --cached --check` and inline `python3 -Werror` checks reading the Markdown tables. The checks compared the following independently of the task numbering order.

| Check | Result |
|---|---|
| Inventory and [milestones](../implementation/milestones.md) | Passed. 160 distinct tasks across 12 milestones, each with an acceptance observation. Every original task ID and all 762 earlier allocation IDs remain. |
| Matrix join | Passed. 1,472 unique IDs and 2,245 task associations. 1,411 scope rows, 23 parent unions, 21 recorded decisions and 17 references. Each task has scope coverage. |
| Dependency graph | Passed. 329 direct edges. Python graphlib topological sort visited all tasks. Every input exists. No edge repeats a transitive path. Each milestone checkpoint reaches every other task in its milestone through prerequisites. |
| Gate probes | Passed. Checked EB before post-baseline tasks, local DB CI before Gate B, approved financial vectors before calculations, finance checkpoint before editor, visual review before affected UI, transport before persistence, locking before demo writes, renderer and FX probes before use, methodology before measurement and release evidence before deployment. |
| Cross-references | Passed. All 16 SPK, 12 VAL and 10 UJ IDs accounted for. Checked M01 context membership and unchanged objectives, scope and verification sections against the starting revision. Checked relative link targets and metadata in the changed documents. |

Structural checks cannot establish that every proposed edge is indispensable or that application behavior passes. Reassess the direct inputs against actual contracts at task preflight. Where nominally independent work shares a changed contract, stop and review the affected scope. No parallel work follows from graph shape. Runtime RED/GREEN is inapplicable to this documentation review. No implementation, deployment, technical test or W6 dry run is claimed. The next workstream requires owner direction.
