---
id: EVID-M01-CI
title: Protected pull request checks
type: evidence
status: Draft
scope: M01 / TASK-0019
---

# Protected pull request checks

On 2026-12-23 the owner approved all three SHA-pinned actions in the [preflight](M01-CI-preflight.md) and removal of only the numeric approval requirement. Implementation and verification from clean codex/m01-foundation at 1886d21, EB-001 adf65d1. The local implementation commit f97fb54 matches the eight changed CI and replay files in public commits 53747ff and 6b5f6a8. The project snapshot and local development repository have separate histories.

## Verification mapping

- CI-015–020, CI-027–034, CI-045–048. Inspect workflow pins, permissions and triggers, checkout, cache, install and executed steps against the PR revision.
- CI-022–026 and TST-056–058. Require local policy tests and live success, missing, skipped, cancelled and failure results with an executed aggregate. Compare actual merge availability.
- CI-035–039. Inspect status-only artifact contents by construction, size, digest and expiry. Store results here independently of artifacts. No release or large traces.
- ADR-0018 and QG-015–017. Inspect actual branch settings, PR checks, current base and merge restrictions. Reserve review and integration decisions for the owner.

## Local verification

On macOS arm64 with Node 26.15.1 and pnpm 12.30.1, node --test scripts/ci-policy.test.mjs initially failed 26 of 30 tests. The initial permissive aggregate rejected only explicit failure. The remaining tests exposed missing diff and runner restrictions. The full import then flagged negative fixtures. A further failing case distinguishes quoted input from executable code on the same line. Final 31/31 passed. Corrected classification of Git path prefixes after a count of 11 instead of 294 protected files on the import. Passed bash syntax, YAML parse with aliases, pnpm lint, pnpm format:check, pnpm test:db-guard (24/24), staged whitespace, hooks and BASE_SHA set to the public main revision for node scripts/ci-diff.mjs. Diff patterns supplement manual review. They cannot guarantee detection of obfuscated changes.

## First positive run

[PR 1](https://github.com/dneprogall/quote-builder/pull/1) head `6b5f6a843af16b9b31550486a4dff1676b5aa91b`, base `c152c676fe6eddc824c55469c35e2441c9addc0a`, integration `3466bcc9f5497322244579be2f6fe75aa94b442d`. [Run 51335546732](https://github.com/dneprogall/quote-builder/actions/runs/51335546732) passed on standard GitHub-hosted ubuntu-24.04 x64.

| Job | ID | Duration | Result |
| --- | --- | --- | --- |
| foundation | 158593400584 | 21 s | Passed policy, protected diff, lint, format, types, architecture, V8 coverage, threshold controls and build |
| browser | 158593400225 | 20 s | Passed independent build and Chromium smoke |
| database | 158593400780 | 78 s | Passed target guards, real synthetic database replay and teardown |
| Quality Gate | 158594263269 | 12 s | Passed mandatory results and artifact upload |

The [workflow](https://github.com/dneprogall/quote-builder/blob/6b5f6a843af16b9b31550486a4dff1676b5aa91b/.github/workflows/ci.yml) uses pull_request, contents read, no persisted checkout credentials, no deployment secrets, no build reuse and per-PR cancellation. SHA-verified Node and pnpm precede frozen installs. Only the pnpm store is cached. PR data enters scripts through environment variables. GitHub push protection was enabled at preflight.

Supabase CLI 3.7.0 used the dedicated runner socket and a pinned engine ID. The database log for qb186511fc934e7c confirmed both resets and teardown. All three sets of schema, ordered row and generated type digests matched [TASK-0018](M01-foundation.md). No hosted backend involved. GitHub reported quality-51335546732-1 at 293 bytes, SHA-256 `1ea56beb8fa2a49465dfcadb2f599c68097062b2dc1ce933e6fbd12a179be742`, created Dec 23 12:47:05 UTC and expiring Dec 30 12:47:03 UTC. Only quality.json was selected.

## Protection

After registration, reopened [main rule 88272410](https://github.com/dneprogall/quote-builder/settings/branch_protection_rules/88272410). Applies to one branch. Required PR, up-to-date branch, resolved conversations, no bypass, no force pushes or deletion. Quality Gate is required from GitHub Actions. Require approvals is off by explicit owner decision. Solo owner review remains mandatory. PR 1 showed four passes, Required on the gate and no conflicts. Draft independently disabled merging, so this observation alone cannot establish the change in eligibility for negative controls. No merge or owner review claimed.

## Merge eligibility experiment on 2026-12-23

The owner authorized a separate open [PR 2](https://github.com/dneprogall/quote-builder/pull/2) for TASK-0019 on codex/m01-gate-controls. Local verification resumed at ceb1c5d. The original PR remained a draft. Each control started from public 6b5f6a8 with only the workflow fixture changed. No change to the gate implementation, application, protected expectations or main policy. The browser, database and foundation jobs still ran. The additional probe had no token permissions. A missing result used the unchanged browser steps with a different job identifier. This tests an absent mandatory key even when every supplied result is successful. It does not simulate a workflow that never starts.

The following observations combine GitHub PR merge controls, Actions jobs and artifact metadata. Each link identifies the executed mandatory result step. Enabled and disabled refer to the merge button before advancing the test branch. No merge was attempted.

| Input | PR head | Run | Required Quality Gate | Merge | Artifact retention |
| --- | --- | --- | --- | --- | --- |
| success | `2a9997d8d7aa1385a77ae9c00c3ec30f04bcff4a` | 51386137011 | [success](https://github.com/dneprogall/quote-builder/actions/runs/51386137011/job/158769599466) | Enabled | 7 days |
| failure | `a65899466f504ca789948aa5e9551b33089302f9` | 51386641304 | [failure](https://github.com/dneprogall/quote-builder/actions/runs/51386641304/job/158771234058) | Disabled | 14 days |
| skipped | `4a897c02a9713bdb16eaa572fd1fda2b8f18d027` | 51387074214 | [failure](https://github.com/dneprogall/quote-builder/actions/runs/51387074214/job/158773151057) | Disabled | 14 days |
| missing | `015d27de9f6ae416df7069a106d9678b650d9c8a` | 51387672471 | [failure](https://github.com/dneprogall/quote-builder/actions/runs/51387672471/job/158774961747) | Disabled | 14 days |
| cancelled | `efc97524af3b453a2d7006767723f2901e446616` | 51388158736 | [failure](https://github.com/dneprogall/quote-builder/actions/runs/51388158736/job/158777333213) | Disabled | 14 days |

The success probe printed a marker. Failure exited 1, skipped used a false job condition for the extra probe, and missing renamed browser to renamedbrowser in both the job map and needs. The cancellation request was issued only after the other three jobs passed, while probe was sleeping. GitHub marked the probe cancelled, ran the aggregate and recorded failure on the mandatory result step. In all four negative cases the required check failed and the merge button was disabled. The gate itself never skipped. The status reports were 297, 304, 304, 299 and 305 bytes in table order. No raw logs, browser traces or database dumps were uploaded.

Cross-checked all five heads and the result step against the GitHub Actions jobs endpoint. Compared expiration timestamps via the artifacts endpoint. The only changed file relative to the foundation head in every control tree was .github/workflows/ci.yml. The PR endpoint confirmed PR 2 closed at 17:01:20 UTC without merging, PR 1 still open in draft and main unchanged at c152c67. Current-base and conversation resolution requirements were inspected on the saved rule. Their interactive experiments are [W4 sandbox evidence](M00-W4-github-controls.md). No test push to main or change of base occurred here.

The local regression at ceb1c5d passed pnpm lint, format:check, typecheck, test:architecture (22), test:coverage (3), test:coverage-controls, test:db-guard (24), test:e2e (build and Chromium 1) and node --test scripts/ci-policy.test.mjs (31). The local gate CLI also returned the expected exit codes and status-only JSON in five temporary cases. The live PR results above establish actual blocking. No production expectations or threshold changes.

TASK-0019 technical checks passed. Require CI on the final draft revision and explicit owner review before Merge Ready. The [readiness review](../implementation/m01-readiness.md) requires owner review before the TASK-0020 exit decision. No merge, milestone acceptance, release or M02 authorization follows from these checks.
