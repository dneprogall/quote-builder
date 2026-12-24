---
id: EVID-M00-W4-ELIGIBILITY-20261219
title: Gate A provider eligibility and W4 validation review
type: evidence
status: Draft
scope: M00 / W4 / TASK-0004 planning / SPK-01 through SPK-03
---
# Gate A provider eligibility and W4 validation review

The owner confirmed W3 completion and authorized W4 on 2026-12-19. The original 2026-12-19 review covered planning and public documentation only. The [validation register](../governance/open-items.md) records two passed documentary checks and one passed sandbox check. W4 evidence is ready for owner review as of 2026-12-21. The [task index](../implementation/task-index.md) is unchanged.

## Revision and method

Local workspace date 2026-12-19, Darwin arm64, Python 3.14.3, Git 2.31.1. Branch master, HEAD `918365067824cda2099e3a79430ed7edfa512cd3` plus uncommitted W3 and W4 documents. Used `git status -sb`, `git rev-parse HEAD`, `git branch --list`, `git remote`, `git diff --check` and inline Python checks of plan links, IDs and gates. Only master exists locally and no remote is configured. No package manifest for an application, GitHub CLI on PATH or authorized GitHub target was identified. No conclusion about the existence of other online repositories follows.

Public official pages below were reviewed via browser search and direct document retrieval on the workspace date. Findings cover published service plans. Account consumption, remaining capacity, endpoint behavior, actual deployment and workflow enforcement were not measured. Recheck terms and available capacity before any adoption. No signed-in account inspection, resource creation, paid configuration, upload, experiment or commit occurred.

## VAL-001 / SPK-01 — Supabase Free

**Passed for the published eligibility criteria.** The [plan](https://supabase.com/pricing) lists $0 monthly, two active projects, 500 MB database space, 50,000 monthly active users, 5 GB egress and 5 GB cached egress. The project cap remains **one** hosted project. The provider can pause inactive free projects after a week. Keep public and demo entry independent of hosted availability. Do not promise uninterrupted private access.

The [Auth configuration](https://supabase.com/docs/guides/auth/general-configuration) supports disabling email confirmation. This gives no proof of mailbox ownership. [Rate limits](https://supabase.com/docs/guides/auth/rate-limits) apply even to free authentication. VAL-006 must separately demonstrate secure password change without SMTP or email OTP. [Backup guidance](https://supabase.com/docs/guides/platform/backups) recommends regular exports on Free. Do not rely on provider restore, and preserve the project's local encrypted backup and VAL-009 requirements.

Retain the candidate under ADR-0004, ADR-0016 and ADR-0020. Before provisioning check account eligibility, existing usage, expected data growth and egress against the applicable limits. Unknown headroom or a billing requirement blocks adoption. Affected planning includes TASK-0017, TASK-0037 and TASK-0154. No database was created.

## VAL-002 / SPK-02 — Cloudflare Pages Free

**Passed for the published eligibility criteria.** [Static asset requests](https://developers.cloudflare.com/pages/functions/pricing/) are free when no Function runs. The [Free limits](https://developers.cloudflare.com/pages/platform/limits/) include 20,000 files and 25 MiB per file. The 500 monthly builds listed for Pages builds do not establish a measured Wrangler deployment allowance. Check upload limits again at deployment. The [Pages overview](https://www.cloudflare.com/products/pages/) describes included SSL.

[Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) supports an externally built directory, a pages.dev hostname and branch previews. It cannot be converted in place to Git integration. [GitHub Actions delivery](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/) is documented. Review the exact Wrangler version and action pins before adoption. No token is needed for this documentation review.

[Serving behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/) distinguishes SPA fallback and directory-specific 404 pages. Test an asset-directory 404 with no root 404 as a candidate under VAL-007. Inspect actual status, content type and body for deep links, unknown application routes and missing assets. [Preview defaults](https://developers.cloudflare.com/pages/configuration/preview-deployments/) include a noindex header. VAL-008 must still inspect headers, bundle, routes and network for demo-only isolation. A crawler directive cannot enforce access control. Retain ADR-0016–0017 and ADR-0019 constraints for TASK-0152–0153. No deployment occurred.

## VAL-003 / SPK-03 — GitHub Free

**Passed for the authorized public sandbox.** GitHub documents [protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) and [rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) on public Free repositories. [Available rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) support PR and check requirements. Linear history conflicts with the selected merge-commit method. Apply protection to administrators and inspect bypass actors explicitly.

[Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions) distinguishes free standard public runners from chargeable larger runners. GitHub Free lists 500 MB of included artifact storage and 10 GB cache per repository. Confirm applicable storage accounting and headroom separately before using either. The proposed synthetic checks need neither uploads nor caches. Never use paid runners, paid overages or public self-hosted runners.

GitHub can treat skipped and neutral check conclusions as satisfying a required check. Under ADR-0018 and CI-022–026, inspect the final required aggregate itself and prove it rejects any absent, skipped, cancelled or failed mandatory result. The aggregate must run even when an upstream job fails. A skipped aggregate cannot demonstrate enforcement. Solo owner review remains distinct from an independent approval.

### Experiment authorized on 2026-12-19

Use an explicitly authorized public GitHub Free test repository. Recommended name is `quote-builder-w4-checks` under the owner's confirmed account. If it already exists, do not reuse it without authorization. Publish only standalone synthetic files, test commits, a minimal workflow, PRs and test review threads. Use ordinary standard hosted Linux runners, read-only workflow permissions, no repository secrets, no third-party actions, no caches or published artifacts. Keep local project files and Git history private. No changes to existing repositories, force pushes, branch deletion, production access or automatic cleanup.

| Control | Required evidence after authorization |
|---|---|
| Scope and effective rules | Record account plan, visibility, protected main, required PR and checks, strict current base, resolved conversations, merge commits and effective restrictions on admins, direct pushes, deletion and force pushes. Inspect restrictions without destructive probes. |
| Positive control | Observe a synthetic PR whose required checks finish successfully. Record run ID, revision, event, required check name and merge eligibility. Do not bypass owner review. |
| Negative controls | Compare absent, skipped, cancelled and failed mandatory jobs independently against a successful control. Inspect both aggregate conclusion and actual merge eligibility. Record missing evidence as blocked. |
| Conversation and base | Compare an unresolved thread with a resolved one. Use two synthetic PRs to observe a stale base after an approved merge and the updated branch state. Preserve the merge commit and source hashes. |
| Applicability | Sanitize evidence and record any limitation. Verify the actual project controls again before relying on them. A sandbox cannot prove the configuration of a separate repository. |

The [2026-12-21 practical results](M00-W4-github-controls.md) cover protection settings, CI outcomes and conversation resolution. The owner-reviewed merge of PR 5 demonstrated current-base enforcement on PR 1 before and after updating it. Changing a mandatory control requires separate change control. No local experiment can establish hosted enforcement.

## W4 exit and later gates

The [plan](../implementation/eligibility-validation-plan.md) covers VAL-001–012 and SPK-01–16. Candidate task allocations below do not defer earlier prerequisites or change the dependency graph. All later experiments remain Not Run. No additional Gate A experiment is outstanding. W5 requires separate direction from the owner. EB-001 remains pending.

| Gate | Evidence still required |
|---|---|
| M01 and each adoption | TASK-0009–0010, VAL-005 / SPK-04–05. Check exact runtime support, peers, licenses, security, ESM and frozen install, build and tests before adoption. TASK-0017 / SPK-06 requires isolated local Supabase CI and a negative target guard at Gate B. |
| Before affected UI | VAL-011 has no spike. Four owner-approved Dashboard and Quotes List light/dark references precede dependent screens. |
| M03 and M05 | TASK-0037 / SPK-07 covers password change. TASK-0065 / SPK-08 requires exact decimals, raw scale rejection and maximum amounts through real local RPC and readback. TASK-0066 / SPK-11 must precede dependent demo writes, including [cross-tab reset](../governance/CR-0025.md). |
| M07–M09 | TASK-0107 / SPK-10 requires actual multipage, selectable EN/RU PDF evidence. TASK-0117 / SPK-09 requires all 90 directed nonidentity pairs, browser access, provider terms, rates and dates. Identity rates and inferred reciprocals cannot fill missing pairs. |
| Before performance acceptance | TASK-0146–0147 / SPK-16 must establish approved VAL-012 conditions before dependent measurements. [CR-0024](../governance/CR-0024.md) preserves mandatory optimized local measurements at the first release. |
| Hosting and release | TASK-0152–0155 / SPK-12–15 cover routing, preview isolation, isolated encrypted recovery and immutable release metadata. Apply before first dependent use, including any earlier risky migration. Require separate authorization for hosted actions. |
