---
id: PLAN-M00-W7
title: M01 readiness review
type: procedural
status: Draft
scope: M00 / W7 / TASK-0009 through TASK-0020
---
# M01 readiness review

**[SPK-04](../evidence/M01-SPK-04.md) passed locally. [SPK-05](../evidence/M01-SPK-05.md) passed locally. The owner accepted both and approved the versions on 2026-12-21.** W7 reviewed the planning inputs on 2026-12-21. The [baseline](../governance/engineering-baseline.md) was accepted at `adf65d1` on 2026-12-21. The [task index](task-index.md) alone records lifecycle status and the [dependency graph](dependency-graph.md) alone defines hard prerequisites. The following observations explain the current blockers and evidence needed at preflight. No task, experiment, dependency adoption or remote action is authorized here.

## Entry and decision order

The owner confirmed W3 traceability, W4 eligibility, W5 allocation and W6 agent checks. See the [W7 evidence](../evidence/M00-W7-exit-review.md) for the scope of that review. The owner confirmed W7 and W8 and directed M01 preflight. Acceptance alone grants no implementation authority.

The first ordinary M01 task is TASK-0009 after TASK-0008 and explicit authorization for the runtime investigation. A1 covers one task. Check the scope, expiry and conditions of any wider grant. Keep one implementation task in progress by default. Early research would require a separate explicit scope and revision. No M01 technical result is assumed as a prerequisite for accepting EB-001.

Apply the [integration register](integration-register.md) at the earliest affected use. SPK-04 and SPK-05 produce VAL-005 evidence. The owner decides on adoption before the approved combination enters the project. Recheck later tools at adoption. SPK-06 supplies the local database CI evidence before the migration harness and Gate B. The exit review evaluates Gate B using preceding evidence. None of these reviews requires its own successful outcome to begin.

## Definition of Ready

Use this assessment with each task row below and the [context manifest](agent-context-matrix.md). Revalidate all ten dimensions before execution.

| Dimension | W7 observation | What to verify at entry |
|---|---|---|
| DOR01 Objective | Each specification matches one M01 outcome. | Confirm scope against the index and inspect for existing work. |
| DOR02 Requirements | Each task resolves to [allocated IDs](requirement-allocation-review.md), [sources](../governance/requirements-traceability.md) and applicable decisions. | Read current source sections and child checks. Verify acceptance of applicable decisions. |
| DOR03 Hard dependencies | Every M01 task has at least one outstanding input. | Check direct and transitive results in the graph and current revision evidence. Numeric order alone is insufficient. |
| DOR04 Validations | Provider eligibility has bounded W4 evidence. VAL-005 has local runtime and dependency evidence. [Local SPK-06](../evidence/M01-SPK-06-local.md) and [CI controls](../evidence/M01-SPK-06-ci.md) passed. | Verify [actual dispositions](../governance/open-items.md), conditions, freshness and task-specific timing. |
| DOR05 Contracts | Required inputs and outputs are identified below. Exact versions, scripts and actual environment contracts remain unverified. | Inspect approved versions, fixtures, configuration, interfaces and affected tests. Invalidate stale evidence on change. |
| DOR06 Scope | Every specification has exclusions. | Check authorized role, targets, permitted side effects and remaining WIP. |
| DOR07 Acceptance | Each task has an observable outcome and evidence instructions. | Match every applicable criterion to a check before starting. Do not infer approval from a draft. |
| DOR08 Verification | Methods are documented. No application scripts or results are confirmed. | Verify the real manifest, locked inputs, baseline checks, controls and evidence capture. Investigate unexpected passes. |
| DOR09 Conflicts | No active contradiction identified in the reviewed M01 scope. Pending decisions remain gates. | Stop on changed authority, unresolved expectations or conflicting contracts. Apply [change control](../governance/change-control.md). |
| DOR10 Environment and authority | M01 implementation authorized after research until the next decision. SPK-06 authorized locally and in its sandbox. Confirm new reset scope before TASK-0018. | Confirm EB-001, task authorization, permitted tools, known environment, data sensitivity, cost, target, impact and recovery state. |

## Task preflight observations

| Specification | Input or decision still needed | Evidence the task must supply |
|---|---|---|
| [TASK-0009](tasks/M01/TASK-0009.md) | Accepted baseline, authorized SPK-04, isolated fixture and local/CI scope | Official support and license evidence, actual versions and reproducible frozen build |
| [TASK-0010](tasks/M01/TASK-0010.md) | Validated runtime and separately scoped SPK-05 | Exact candidate matrix, peers, ESM, license, security, build and tests, recorded adoption decision |
| [TASK-0011](tasks/M01/TASK-0011.md) | Approved runtime and dependency pins, verified license inputs | Single repository, [MIT and dneprogall](../governance/CR-0001.md), lockfile, clean install and accurate documentation |
| [TASK-0012](tasks/M01/TASK-0012.md) | Pinned installation, validated React, TypeScript and Vite | Strict type failure control, valid build and inspection for source maps and service workers |
| [TASK-0013](tasks/M01/TASK-0013.md) | Working entry and approved lint, format and hook tooling | Separate failing fixtures, clean checks and correspondence with staged content |
| [TASK-0014](tasks/M01/TASK-0014.md) | Lint setup, reviewed boundaries and compatible enforcement tools | Legal imports, rejected boundary violations and cycles, design control review |
| [TASK-0015](tasks/M01/TASK-0015.md) | Minimal build, validated unit tooling, reviewed module and glob classification | Behavioral RED/GREEN, failing assertion and module-level line and branch evidence |
| [TASK-0016](tasks/M01/TASK-0016.md) | Local build, approved browser tooling and deterministic target | Chromium success and deliberate failure with sanitized report |
| [TASK-0017](tasks/M01/TASK-0017.md) | Pinned repository, validated tooling, explicit DB reset and CI experiment permissions | Isolated local and CI runs, migration, tests, guard rejection, teardown and resource evidence |
| [TASK-0018](tasks/M01/TASK-0018.md) | Valid SPK-06 result, confirmed disposable local target and authorized resets | Two clean replays, consistent generated types and pre-mutation rejection of unknown or hosted targets |
| [TASK-0019](tasks/M01/TASK-0019.md) | All four graph inputs, actual project controls, authorized PR and CI scope | Exact revision checks, successful control, four distinct failure controls, effective merge restrictions and permissions |
| [TASK-0020](tasks/M01/TASK-0020.md) | Complete preceding evidence on the integration revision, owner review | Gate B assessment, exceptions requiring decisions, remaining blockers and recorded owner disposition |

## Boundaries that affect acceptance

- The local repository already contains planning history. Preserve it. TASK-0011 excludes remote creation and pushes. The approved project destination is `dneprogall/quote-builder`. The [W4 sandbox](../evidence/M00-W4-github-controls.md) is separate. Obtain authority before publishing, configuring the project or relying on its CI, including any earlier CI experiment.
- The runtime preference is a candidate direction. Use [dependency compatibility](../architecture/dependency-compatibility.md) and current official evidence at investigation time. A later finance, design or browser dependency in an allocation does not authorize installing it early.
- Check the available README and browser smoke at foundation scope. Real product screenshots, complete Chromium journeys and deployed checks still apply at their own gates. Use [coverage groups](../testing/test-coverage-matrix.md) without hiding missing behavior or averaging across groups.
- Distinguish an intentionally failing control from a broken harness. Preserve the original failure and the subsequent result. A missing, skipped, cancelled, failed, blocked or inconclusive mandatory check blocks completion. Record a reason for genuine non-applicability. Follow [quality gates](../testing/quality-gates.md) and [test integrity](../testing/test-integrity-policy.md).
- Record task, criterion, revision, environment, command, date, result, evidence, limitations and owner decisions. Check the staged and committed content. Gate B requires real local DB CI, a protected project workflow and owner acceptance. M02 needs its own authorization.
