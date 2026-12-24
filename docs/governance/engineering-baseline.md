---
id: EB-001
title: Engineering Baseline
type: decision
status: Accepted
scope: P0
---
# EB-001 — Accepted engineering baseline

W1/W2 owner-approved. The owner confirmed [W3 completion](../evidence/M00-W3-exit-review.md) on 2026-12-19. The owner confirmed [W4 completion](../evidence/M00-W4-eligibility-review.md) on 2026-12-21. The owner confirmed [W5 completion](../evidence/M00-W5-exit-review.md) on 2026-12-21. The owner confirmed [W6 completion](../evidence/M00-W6-dry-runs.md) on 2026-12-21. The owner confirmed [W7 completion](../evidence/M00-W7-exit-review.md) on 2026-12-21. The owner confirmed W8 completion on 2026-12-21. No implementation or hosted-resource authorization. P0 zero paid infrastructure, at most one hosted Supabase project, Cloudflare Pages Free, local-first validation. Preserve all approved requirements and protected tests.

## Acceptance checklist

The [W8 report](../evidence/M00-W8-review.md) records scope, methods, limitations and the owner decision sequence. “Reviewed” means supporting evidence is available for owner review. The owner accepted the checklist with its documented evidence boundaries.

| ID | Criterion | W8 finding | Evidence |
|---|---|---|---|
| EBC-01 | Original sources reviewed | Reviewed | [Register](consolidation-register.md), [source reconciliation](../evidence/M00-W3-exit-review.md) |
| EBC-02 | Decision inventory complete | Reviewed | [REC review](../evidence/M00-W3-decision-review.md), [22 accepted ADRs](../decisions/README.md) |
| EBC-03 | Amendments reconciled | Reviewed with historical limits | [Provenance](../evidence/M00-W3-provenance-review.md), [CR-0013](CR-0013.md), [CR-0017](CR-0017.md) |
| EBC-04 | Canonical documents complete | Reviewed for planning | [Documentation index](../README.md), [implementation guide](../implementation/README.md) |
| EBC-05 | Stable IDs and references | Reviewed | [Matrix](requirements-traceability.md), [allocation](../implementation/requirement-allocation-review.md) |
| EBC-06 | Conflicts resolved or explicitly blocked | Reviewed with downstream gates | [Open items](open-items.md), [risk register](../deployment/risk-register.md) |
| EBC-07 | ADR consistency | Owner accepted all 22 ADRs under DOC-054 | [Decision set](../decisions/README.md), [ADR review](../evidence/M00-W3-fx-review.md) |
| EBC-08 | Task-level traceability | Reviewed | [W5](../evidence/M00-W5-exit-review.md), [graph](../implementation/dependency-graph.md), [index](../implementation/task-index.md) |
| EBC-09 | AGENTS operational completeness | Reviewed with two assisted observations | [Context](../evidence/M00-W6-context-review.md), [ten sessions](../evidence/M00-W6-dry-runs.md) |
| EBC-10 | Verification traceability | Reviewed for planning | [Verification mapping](../evidence/M00-W3-verification-review.md), [integration register](../implementation/integration-register.md), [W7](../implementation/m01-readiness.md) |
| EBC-11 | Open blockers and gate timing | Reviewed | [Validation timing](../implementation/eligibility-validation-plan.md), [Gate A–D](../deployment/readiness-checklist.md) |
| EBC-12 | No sensitive data | Reviewed within scan scope | [W8 content inspection](../evidence/M00-W8-review.md) |
| EBC-13 | Document checks | Reviewed | [Assembly](assembly-review.md), [W8 checks](../evidence/M00-W8-review.md) |
| EBC-14 | Applicable validation gates | Reviewed for Gate A eligibility | [Published conditions](../evidence/M00-W4-eligibility-review.md), [GitHub sandbox](../evidence/M00-W4-github-controls.md) |
| EBC-15 | Explicit owner acceptance | Accepted by the owner on 2026-12-21 at `adf65d1` | [Authority](documentation-policy.md), [Gate A](../testing/quality-gates.md) |

## Decision record

On 2026-12-21 the project owner explicitly accepted ADR-0001 through ADR-0022 as a set at `a2393decdc1123cdf6240e2e4e5d36b06abb666c` after the W8 review. This resolves EBC-07. Only status and provenance changed in those records. The dated W8 report describes the state before this decision.

On 2026-12-21 the owner explicitly accepted EB-001 for QuoteBuilder P0 at `adf65d12904b13c1ece9af0c9e663966d2cb76a2`, confirmed W8 completion and directed the transition to M01. This closes EBC-15 and Gate A. The accepted revision fixes the requirements, architecture, verification rules and planning inputs. Earlier pending-baseline notices reflect their preparation dates. Document metadata retains its own lifecycle. Dated evidence and original sources retain their original authority.

The owner authorized progress through M01 up to the next decision. [TASK-0009](../implementation/tasks/M01/TASK-0009.md) requires separate authorization for SPK-04. No technical result, dependency adoption, risk exception or publication is implied. Recheck any material change before activation. Keep future validation obligations and every operational permission separate from baseline acceptance.
