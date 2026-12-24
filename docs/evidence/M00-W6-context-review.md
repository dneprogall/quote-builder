---
id: EVID-M00-W6-CONTEXT-20261221
title: Agent instructions and context review
type: evidence
status: Draft
scope: M00 / W6 / TASK-0006 planning
---
# Agent instructions and context review

The owner confirmed W5 and authorized W6 on 2026-12-21. This review covers the planning deliverable in [handoff step 6](../implementation/local-handoff.md). The [graph](../implementation/dependency-graph.md) identifies TASK-0005 as the prerequisite. The [W5 review](M00-W5-exit-review.md) and owner confirmation support planning. The [index](../implementation/task-index.md) retains Planned. No formal task closure, ADR adoption or EB-001 acceptance follows.

## Review against the consolidated repository

Started on clean master at `24beda9ad244f4e7bf93540feac35b4c36648825`. Used `git status -sb`, `git rev-parse HEAD`, `date -u`, `find`, `rg`, `git diff`, `git diff --check` and inline `python3 -Werror` checks of the working tree against that revision. Compared the [allocation](../implementation/requirement-allocation-review.md) to the [matrix](../governance/requirements-traceability.md) and reviewed all 54 TASK-0006 entries. The [context manifest](../implementation/agent-context-matrix.md) gives the paths and freshness conditions. This is a static review. The [scenario record](../implementation/agent-dry-run.md) separately controls observation of AIDR-01–10.

| Control | Review and limits |
|---|---|
| Authority and scope | [AGENTS](../../AGENTS.md) §§1–3 and 10 match the [documentation policy](../governance/documentation-policy.md), [change control](../governance/change-control.md), AGT-033–035 and AGT-043. Preserve conflicts even across levels. Stage 13 of the [consolidation register](../governance/consolidation-register.md) covers A1–A3 and handoff. ADR-0022 covers authority. Autonomy and WIP remain procedural. |
| Architecture and finance | §§4–5 align with [boundaries](../architecture/application-architecture.md), [calculations](../domain/financial-calculations.md) and [database responsibilities](../data/database-functions.md). ADR-0006 describes exact decimal arithmetic. The specification resolves the line discount operand. Candidate examples do not establish golden approval. |
| Test integrity | §§5–6 and 8 cover AGT-001–023 and AGT-024–032 under ADR-0015. Read the full [integrity policy](../testing/test-integrity-policy.md) for assertion quality, suppressed failures, preservation, separate approval and regression steps. Never infer permission from a passing implementation. |
| Evidence | §§5, 8–10 cover AGT-036–042 and QG-011–014 under ADR-0015 and ADR-0018. Compare the actual staged and committed trees. An evidence-only commit can preserve still-applicable checks. Each mandatory missing result blocks closure under the [quality gates](../testing/quality-gates.md). |
| Data and escalation | §§5–7 and 10 cover TST-002–003 and TST-021–022 under ADR-0014 and ADR-0015. SEC-019–021 rely directly on [security](../architecture/security.md) and the [exposure runbook](../deployment/runbooks/credential-exposure.md). Stop and notify the owner on suspicion without echoing sensitive content. No new ADR is inferred. |
| Release | §§2, 7–10 reserve authorization and acceptance to the owner. Check [release prerequisites](../deployment/release-process.md) and ADR-0019 against the exact target and main revision. |
| Status and handoff | §§8–10 implement REC-08 and DOC-033–034. For example, the earlier [W5 preliminary report](M00-W5-preliminary/REVIEW.md) cannot supply current dependencies or change task status. Revalidate a received handoff against current authorization and Git state. |

All ADR references describe applicability of proposed records. The [decision inventory](../decisions/README.md) retains its acceptance status.

## Path and command checks

- Found one factual map defect. The original `docs/features/` directory does not exist. The [product features](../product/features/) are under `docs/product/features/`. The DC2 correction and manifest pointer are limited to §11. Compared §§1–10 byte for byte with the starting revision. No protected expectation, scenario input or test threshold changed. Owner review of the protected diff remains required.
- Checked all 12 mapped directories, relative links from the manifest and root guidance, 12 M01 task files, 16 spike files and 22 ADR files. No later individual implementation task specification is inferred. Missing execution context blocks its affected work.
- No application package manifest or pnpm lockfile was present. All 17 pnpm examples in §8 remain candidates. No install, reset, application command, technical validation, hosted operation or production action was performed. Runtime RED/GREEN is inapplicable to documentation.
