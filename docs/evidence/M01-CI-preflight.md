---
id: EVID-M01-CI-PREFLIGHT
title: Public import and CI prerequisites
type: evidence
status: Draft
scope: TASK-0019 / M01
---

# Public import and CI prerequisites

2026-12-23. Implementation and verification on clean codex/m01-foundation at `3001701f6bbb9645e414e0bef9c3c8eb005ff2f8`, EB-001 at adf65d1. The owner authorized the public snapshot, protected settings, draft PR, CI controls and disposable runner databases. Merge reserved. Reviewed [scope](../implementation/tasks/M01/TASK-0019.md), DAG inputs 0014–0016 and 0018, VAL-003 and SPK-06 evidence, [CI](../deployment/ci-cd.md), [gates](../testing/quality-gates.md), [dependency rules](../architecture/dependency-compatibility.md) and accepted ADRs 0004, 0014–0016 and 0018.

## Import

GitHub initialized main at `c152c676fe6eddc824c55469c35e2441c9addc0a`. Used a separate single-branch clone, git archive excluding Finder metadata, and a noreply author address. Checked all 296 regular text files against Git objects and screened for local paths, email domains, private IPs and common secret formats. Only examples and generic paths surfaced. This heuristic cannot prove absence of secrets. Git diff --cached --check flagged seven trailing blank lines. Removed exactly one final newline per affected Markdown file in the export only. This includes two historical copies under superseded/M00-W2-domain. Use original local bytes for historical digest comparison. Verified other blobs unchanged.

macOS arm64, Node 26.15.1, pnpm 12.30.1. Initial offline install lacked registry metadata. Using the existing SPK-05 cache, pnpm install --offline --frozen-lockfile passed, including Husky setup. Passed pnpm lint, format:check, typecheck, test:architecture, test:coverage, test:coverage-controls, test:db-guard and test:e2e including build. Staged whitespace and hook checks passed. No behavior change in export, so RED is inapplicable. Database replay evidence remains [local](M01-foundation.md).

Public commit [8353341](https://github.com/dneprogall/quote-builder/commit/835334156ced23f22fbb6a4b5b70400b192a9a5b) — chore: import the reviewed QuoteBuilder foundation. Verified tree `a34cfd646e0c985f5bc84bbb9c5213ec95477ac9`, parent main, two commits total. Git ls-remote confirmed both branch tips. [Draft PR 1](https://github.com/dneprogall/quote-builder/pull/1) points to that commit. No local ancestors transferred.

## Project controls

Reopened [rule 88272410](https://github.com/dneprogall/quote-builder/settings/branch_protection_rules/88272410). One matching branch, required PR, one approving review, conversation resolution, no administrator bypass, no force push or deletion. Merge commit only. Push protection enabled. Automatic review rejected deselecting mandatory approval as a reduction in protection. It remains enabled. No collaborators have access. Resolve reviewer eligibility with the owner before relying on merge eligibility. Draft state alone cannot prove negative controls.

## Candidate actions for owner decision

Read official release metadata, resolved tags with git ls-remote, inspected action.yml and license at each SHA. All MIT, bundled Node 24 actions, separate from project Node 26.15.1. No action executed or adopted in this preflight.

| Action | Version | Commit | Intended control |
| --- | --- | --- | --- |
| [checkout](https://github.com/actions/checkout/releases/tag/v7.0.1) | 7.0.1 | `3d3c42e5aac5ba805825da76410c181273ba90b1` | Read-only PR integration revision, no persisted credentials |
| [cache](https://github.com/actions/cache/releases/tag/v6.1.0) | 6.1.0 | `55cc8345863c7cc4c66a329aec7e433d2d1c52a9` | pnpm store only, scoped to platform, runtime and lockfile |
| [upload-artifact](https://github.com/actions/upload-artifact/releases/tag/v7.0.2) | 7.0.2 | `cf430e030ddbb5b0abf93d22962f4752f3646cd9` | Sanitized status evidence, 7 days for success and 14 for failure, no raw traces |

Pending security and runner validation, frozen checks on Linux, protected diff checks, SQL replay, executed aggregate with separate failed, missing, skipped and cancelled controls, required check binding, current base and final review. Project Actions evidence and Gate B remain outstanding.
