---
id: SPEC-QG
title: Quality Gates
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Quality Gates

Working canonical specification; EB-001 pending. Based on the approved consolidation register, original source requirements and available Stage 09–13 decision context. Atomic requirement IDs and independent historical audit remain pending. No implementation authorization.

## Gate model
Mandatory applicable gates fail closed: missing, skipped, cancelled, failed, blocked or inconclusive evidence is not a pass. Earliest applicable gate takes precedence. A documented non-applicability requires rationale; cannot waive mandatory P0. Owner alone accepts baseline, milestones, risk, PR and release. Planning approval is not implementation authorization.

| Gate | Required outcome |
|---|---|
| A — eligibility / M00 | Source reconciliation, canonical baseline, ADR/trace, inventory/DAG, AGENTS, initial DoR, applicable eligibility validations and owner acceptance |
| B — foundation / M01 | Pinned runtime/lockfile, lint/types/build/unit/architecture, real local DB CI, failure detection, secure Git/CI controls |
| Incremental task/milestone | AC, TDD where applicable, targeted/module/static/integration/browser checks, relevant coverage, scope/security/docs/trace, diff and evidence |
| C — system / M10 | All applicable P0 behavior, full regression, real RLS/contracts, finance, PDF, browser/a11y/performance, security and documentation |
| D — release / M11 | Exact candidate revision, owner authorization, applicable backup/migration verification, deploy, production smoke, release record and stable tag/acceptance |

CI grows with M01–M10. Install frozen lockfile; pin runtime and actions; lint, typecheck, build, unit/coverage, architecture, local DB, component/Storybook/a11y, contracts, finance, E2E and artifact checks as introduced. Final required CI aggregate must fail on missing/skipped/cancelled mandatory jobs. No hosted fallback. GitHub Free controls pending VAL-003. Critical security findings block; High affected findings require review, Moderate assess, Low track; mandatory violations block regardless of severity. No agent self-approval. Exact scripts remain pending. Preserve historical VG/FIR/CG references under [CR-0017](../governance/CR-0017.md). Individual identities remain unverified. Any gap in mandatory gate coverage blocks the affected scope.

## Performance gates
Field p75 targets LCP <=2.5s, INP <=200ms, CLS <=0.1; landing JS <=150 KB gzip, app shell <=250 KB; standard save <=2s, standard PDF <=3s, 50-item PDF <=10s. VAL-012 must establish reference environment, dataset and methodology before affected acceptance. Lab evidence is not field p75 proof. At the first P0 Gate C and Gate D only, missing representative field measurements alone do not block under [CR-0024](../governance/CR-0024.md). Report missing observations as Not Run and insufficient samples as Inconclusive. Require owner disposition of observed field breaches before clearance. The approved VAL-012 method, reproducible optimized candidate measurements, regression review and all applicable local budgets remain mandatory. No invented production telemetry; external telemetry P1. Measure optimized images, lazy heavy routes and bundle budgets; record actual build and conditions.

## Task evidence and lifecycle
DoR: objective, requirement refs, hard deps, applicable validations, contracts, scope, AC, verification, no blocking conflict, authorized environment. DoD: AC, TDD where applicable, automated/manual checks, architecture, scope, integrity, docs/trace, diff, commit and evidence. Record task/requirement, method, command, environment, revision, result, date, evidence and limitations. Verification labels: Passed, Failed, Not Run, Blocked, Inconclusive, Not Applicable. Precommit verification binds actual tree; verify committed correspondence. Relevant changes invalidate evidence; evidence-only commit may preserve applicable checks. Final integration revision requires CI. Task Complete differs from Merge Ready (CI + owner review), Merged (actual main), milestone acceptance and release acceptance. No fabricated evidence or automatic closure. Tracker is sole status authority; reports historical.

## Release safeguards
Use exact selected main commit, explicit owner authorization, serialized deployment, build verification, backup before risky migration, DB verification, frontend deployment, smoke and record. No production access without explicit scope. RC metadata VAL-010 pending. Failed checks block affected release; rollback only under approved recovery policy. See [manual verification](manual-verification.md).
