---
id: SPEC-REL
title: Release Process
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Release Process

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Candidate and authorization
SemVer 0.x development, 1.0.0-rc.1 candidate, 1.0.0 stable. All applicable P0 verified, M00–10 accepted, CI/security/finance/contracts/browser/PDF/a11y/performance/docs/risk evidence bound to exact revision. Owner authorizes exact selected main commit and target. For the first P0 release, document each field metric separately under [CR-0024](../governance/CR-0024.md), including any evidence limitation and reason. Missing mandatory checks or failed local budgets block clearance. Reassess available field evidence before the next release. No agent self-authorization.

## Sequence
1. Record candidate revision, scope, risks and authorization.
2. Build and verify exact candidate; no cross-commit artifact reuse.
3. Verify target and backup before risky migration.
4. Apply authorized forward migrations and verify DB/RLS.
5. Deploy static frontend via validated Direct Upload.
6. Execute production smoke using synthetic data; record results.
7. Create immutable stable tag only after successful smoke; owner accepts release.

States: Candidate Ready, Authorized, Deploying, Deployed, Accepted, Failed, Rolled Back. VAL-010 resolves stable metadata before tag; do not silently rebuild different artifact. Failed checks stop affected release. See [rollback](rollback-process.md).

## Smoke scope
Landing, HTTPS/headers, deep link, unknown route, missing asset, demo independence/edit/PDF, synthetic signup/session/protected routes/business/client/quote/PDF/dashboard/logout/metadata. Individual historical PST01–18 identities remain unverified. Follow [CR-0017](../governance/CR-0017.md) and record current smoke evidence for the authorized revision. Portfolio evidence sanitized, no private data. Release and portfolio acceptance distinct.
