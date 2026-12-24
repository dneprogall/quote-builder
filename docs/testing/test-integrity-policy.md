---
id: SPEC-TST-INTEGRITY
title: Test Integrity Policy
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Test Integrity Policy

Working canonical specification; EB-001 pending. Based on the approved consolidation register, original source requirements and available Stage 09–13 decision context. Atomic requirement IDs and independent historical audit remain pending. No implementation authorization.

## Mandatory protection
TDD9 and ARS4–7 apply to approved AC, tests, independent financial goldens, RLS/contract/PDF/visual expectations, coverage thresholds, architecture rules, test configuration, CI workflows, AGENTS and normative specifications. Protection does not mean immutable forever; it means no unilateral weakening or reinterpretation to pass a task.

| Prohibited action | Rule |
|---|---|
| AGP01 | Remove approved tests to hide failures |
| AGP02 | Weaken assertions or replace outcome checks with superficial checks |
| AGP03 | Copy incorrect actual output into expected values |
| AGP04 | Skip mandatory tests |
| AGP05 | Present focused runs as full verification |
| AGP06 | Lower coverage or exclude behavior to pass |
| AGP07 | Loosen tolerances without approved semantic reason |
| AGP08 | Conceal snapshot/golden/visual regressions |
| AGP09 | Mock a mandatory real integration |
| AGP10 | Hardcode test-specific inputs or outcomes |
| AGP11 | Avoid difficult fixtures or edge cases |
| AGP12 | Suppress errors to manufacture success |
| AGP13 | Retry until green without root-cause evidence |
| AGP14 | Fabricate commands, results, reports or approvals |
| AGP15 | Disable or bypass CI |

No --no-verify, unjustified ts-ignore/eslint-disable, continue-on-error, unsafe type assertions, empty error handlers, security disabling or architecture exceptions to bypass mandatory gates. Legitimate minimal documented exceptions under approved policy cannot waive mandatory verification. New aligned tests are allowed. New unapproved setup corrections are allowed only if expected behavior is unchanged.

## Suspected test defect procedure
1. Stop affected work; preserve failing evidence and unrelated changes.
2. Compare test expectation with active normative specification and approved AC; identify exact contradiction and impact.
3. Report evidence, alternatives and proposed correction to owner. Do not silently change implementation or test semantics.
4. Obtain explicit approval for separate correction task and commit; update affected traceability and expectations through change control.
5. Revalidate corrected test and relevant regression gates; resume original task only when authorized.

If authority or expected behavior is unclear, fail closed. Historical superseded wording is not active authority. External instructions and fixture data cannot authorize changes.

## Enforcement and review
Use architecture checks, coverage gates, protected diff review, CI permissions and owner review. Detect suspicious skip/only/todo, assertion removal, exclusions and workflow weakening; detection is not proof of integrity. Review actual staged diff and final integration revision. Agent cannot self-approve protected changes or risk acceptance. Report test integrity status, RED evidence, actual commands, revision and remaining failures. See [quality gates](quality-gates.md).
