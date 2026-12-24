---
id: SPEC-DOC-CHANGE
title: Change Control
type: governance
status: Draft
scope: QuoteBuilder
---
# Change Control

## Classification
| Class | Meaning | Handling |
|---|---|---|
| DC1 | Editorial, no semantic change | Within authorized documentation scope; review diff |
| DC2 | Factual correction | Provide evidence; escalate if semantics affected |
| DC3 | Normative change | Owner approval before implementation |
| DC4 | Critical finance, security, data, verification or release change | Owner approval, impact analysis and targeted regression evidence |

## Procedure
1. Stop affected work on conflict or missing authority; preserve evidence and unrelated changes.
2. Record CR-NNNN, affected requirement/ADR/task/revision, current and proposed behavior, rationale, alternatives, impact on scope, budget, security, data, tests and dependencies, and proposed verification.
3. Owner accepts, rejects or requests revision. No self-approval or implicit approval. Pending decisions do not authorize implementation.
4. Apply approved change in bounded task and logical commit; update authoritative documents, traceability, ADR supersession, affected tasks and dependency graph. Preserve historical records.
5. Revalidate affected checks and record actual evidence; relevant changes invalidate previous evidence. Resume only when prerequisites and authorization are valid.

Protected tests, goldens, coverage, architecture rules and CI cannot be weakened to make work pass. Suspected defects require separate owner-approved correction task and commit, then regression verification. See [test integrity](../testing/test-integrity-policy.md). Planning freeze permits actual blocker resolution, not speculative expansion. No change may introduce paid infrastructure or additional hosted Supabase projects without explicit baseline amendment. Production operations require separate authorization.
