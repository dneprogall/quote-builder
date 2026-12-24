---
id: EVID-M00-W8-20261221
title: W8 engineering baseline review
type: evidence
status: Draft
scope: M00 / TASK-0008 / EB-001 candidate
---
# W8 engineering baseline review

On 2026-12-21 the owner confirmed W7 completion and authorized planning through the next owner decision or W8 completion. This review began on clean master at `f9ab1d07351b2de242d25ebb937964e0414571c5`. It covers the documentation candidate containing this report. The [checklist](../governance/engineering-baseline.md) links each criterion to its evidence. The [handoff](../implementation/local-handoff.md), [AGENTS](../../AGENTS.md) and [documentation policy](../governance/documentation-policy.md) reserve acceptance to the owner.

**Recommendation.** Adopt the [22 architecture decisions](../decisions/README.md) in their reviewed form. DOC-054 requires accepted ADRs for EBC-07. All remain Proposed. Once the owner disposition is recorded and checked, present the exact resulting revision for a distinct EB-001 decision under DOC-008, DOC-027, DOC-028 and TST-051. Neither decision authorizes technical work. The [M01 entry conditions](../implementation/m01-readiness.md) still apply.

## Sources, scope and decisions

- EBC-01–03. The initial Git snapshot at `9183650` matches the 198 SHA-256 entries of the original [package manifest](../../PACKAGE-MANIFEST.json). The manifest describes the import. Later changes belong to Git history. Both original source files match the registered hashes and line counts. The [crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md) contains 93 and 200 records. Follow the [W3 exit review](M00-W3-exit-review.md) and its corrections over lexical candidates. The nine [assembly replacements](../governance/assembly-review.md) are documented. Original archive containers were not independently authenticated.
- W1 and W2 approval applies to the workstreams recorded in the baseline. W3–W7 confirmations are recorded separately. Working drafts do not carry invented original signing dates. All 25 change records retain Accepted status. Reconstructed historical identifiers and original dates remain subject to [CR-0013](../governance/CR-0013.md) and [CR-0017](../governance/CR-0017.md). The historic AM-11 text remains unverified. [CR-0001](../governance/CR-0001.md) supplies the current MIT and holder decision.
- EBC-04–06. The canonical index now connects current sources, governance, planning and evidence. Completed missing metadata in SPK-04–16, the handoff and assembly report. The [implementation plan](../implementation/implementation-plan.md) points to the existing status and dependency authorities. Draft specification status preserves the distinction between workstream approval and activation. No unresolved conflict was identified that requires a new product rule. Open contract details, tooling pins, design references, implementation tests and risk decisions retain their earlier gates. No residual risk acceptance is inferred.

## Decision consistency at EBC-07

| Records | Comparison and limits |
|---|---|
| ADR-0001–0003 | Feature boundaries, explicit composition, draft ownership and pessimistic writes align with [architecture](../architecture/application-architecture.md) and [state](../architecture/state-management.md). Runtime versions and exact packages await VAL-005. |
| ADR-0004–0006 | [Data contracts](../data/data-access-contracts.md) require owner isolation, versioning and atomicity. [Financial rules](../domain/financial-calculations.md) assign authoritative calculations to the frontend. Corrected stale context about the agreed rounded gross operand. Protected financial vectors and transport proof remain outstanding. |
| ADR-0007–0009 | Shared [demo contracts](../integrations/demo-adapter.md) preserve isolated data, reset safety and account cleanup. [Authentication](../product/features/authentication.md) retains password change and no recovery infrastructure. SPK-07 and SPK-11 still apply. |
| ADR-0010–0013 | Rate and PDF providers remain conditional. [Rates](../product/features/exchange-rates.md), [saved export](../product/features/pdf-export.md), [design](../design/design-system.md) and [accessibility](../design/accessibility.md) retain independent acceptance checks. |
| ADR-0014–0015 | [Testing](../testing/testing-strategy.md) and [integrity](../testing/test-integrity-policy.md) preserve failure detection, real integration and the protected correction process. |
| ADR-0016–0020 | Zero-cost constraints, local isolation, protected Git, exact release identity and forward recovery remain in force. Clarified W4 evidence in ADR-0004, ADR-0016 and ADR-0018. Actual project controls and release operations require fresh evidence and permission. |
| ADR-0021–0022 | [Performance](../architecture/performance.md) and [CR-0024](../governance/CR-0024.md) distinguish field observations from mandatory local budgets. Updated ADR-0022 verification history to distinguish W3 review from owner authority. |

Only supporting context and verification notes changed in the five proposed records. The Decision sections remain identical to the input revision. Nothing here adopts a version, supplier, threshold exception, risk exception or spending commitment.

## Planning and verification

- EBC-08–11. The [matrix](../governance/requirements-traceability.md) has 1,472 identifiers including 23 parent unions. The [allocation](../implementation/requirement-allocation-review.md) preserves 2,245 links to 160 tasks. The directed graph contains 329 direct edges. The [W6 review](M00-W6-dry-runs.md) includes eight initial responses and two assisted observations. The [W7 review](M00-W7-exit-review.md) covers all twelve foundation drafts. Checks and criteria are planned. Application behavior is unverified. Formal task status remains Planned, including TASK-0007 and TASK-0008. Owner workstream confirmation supports this planning review without silently closing tasks.
- EBC-12. Scanned the candidate files for recognizable tokens, key headers, credential assignments, authenticated URLs, email-like strings and local home paths. Reviewed the synthetic address examples in CR-0010 and PRD-033. Removed a machine-specific home path from the handoff. A tracked Finder metadata file remains outside the documentation set. No sensitive value was identified by these checks. Pattern checks cannot establish absence of every possible secret. This review excludes untracked local state, external systems and a full history audit. Review the exact publication set and history before any external transfer.
- EBC-13. Checked YAML fields and unique document IDs for active documentation and top-level review reports. Checked relative link destinations, source line bounds, identifiers, unchanged ADR decisions and task graph structure. Original sources and nested archival evidence retain their bytes. Archived extracted snippets contain relative paths tied to their original locations. Use the current source file for navigation. No remote link availability or live provider status is claimed.
- EBC-14. VAL-001 and VAL-002 have dated documentary evidence. VAL-003 has actual public Free sandbox evidence. Verify account capacity and project configuration before reliance. VAL-004–012 remain Not Run. SPK-06, SPK-08, SPK-10 and SPK-11 have separate timing in the [integration register](../implementation/integration-register.md). No later gate is waived.

## Method and handoff

Local environment was Darwin arm64 with Git 2.31.1, Python 3.14.3 and Ruby 3.4.2. Of 262 candidate files, 199 Markdown documents passed safe loading with unique IDs and nonempty title, type, status and scope. The same set plus root README and AGENTS yielded 2,881 relative Markdown destinations with zero missing paths. This count includes repeated references and excludes fragment validation. The graph passed topological sorting. All allocation IDs matched the matrix and all assigned task IDs resolved. Compared the 22 Decision sections and 160 task rows against the input revision with no differences.

Used Git status, revision and tree inspection, `git show`, `git cat-file`, `git diff --check`, `git diff --cached --check`, local searches, inline Python standard-library checks and Ruby Psych safe YAML loading. Review the final commit identity and tree in the handoff. Runtime RED/GREEN is inapplicable to documentation. No code, test, provider, deployment or publication action was authorized or executed. The pending owner decisions remain EBC-07 and EBC-15.
