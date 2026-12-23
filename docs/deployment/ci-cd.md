---
id: SPEC-CI
title: CI/CD
type: specification
status: Draft
scope: QuoteBuilder P0
---
# CI/CD

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Git and CI
GitHub Flow; protected main, PR checks, resolved conversations, current base, merge commits preserving hashes; no direct push, force or delete. Solo owner review is not independent review; agent cannot approve itself. VAL-003 verifies actual Free controls; missing mandatory control blocks affected gate. Conventional Commits in English; task-scoped staging and diff review, no hook bypass.

Candidate workflows: ci.yml, release-checks.yml, security.yml, deploy-production.yml. Introduce progressively M01–M10. Pin actions by SHA, runtime exact version and frozen pnpm lockfile; cache package store not node_modules. No cross-revision build reuse. Cancel superseded PR jobs, not production deployments. Aggregate CI / Quality Gate fails on missing, skipped, cancelled or failed mandatory checks. Verify failure detection. See [quality gates](../testing/quality-gates.md).

## Security
Default read permissions; least privilege per job. No untrusted PR secrets, pull_request_target privileged execution, shell interpolation of untrusted inputs, privileged tokens, self-hosted public PR or untrusted artifact reuse. Protected test/config/fixture/golden/coverage/workflow diff checks flag skip/only/todo, removed assertions, continue-on-error, ts-ignore and eslint-disable; owner review remains necessary. No automatic bypass. Security scanning where supported; Critical blocks, High affected review, Moderate assess, Low track.

## Artifacts
Sanitized synthetic evidence only. Retention: success 7 days, failure 14 days, release 30 days, large traces 7 days. Preserve durable evidence outside expiring CI artifacts. Preview demo-only; production manual authorized exact main revision, serialized. Actual workflow syntax and runner availability pending.
