---
id: EVID-M00-W4-GITHUB-20261221
title: GitHub Free sandbox controls
type: evidence
status: Draft
scope: M00 / W4 / TASK-0004 planning / SPK-03 / VAL-003
---
# GitHub Free sandbox controls

**Passed for the authorized sandbox.** On 2026-12-21 the signed-in owner account showed GitHub Free and the [authorized sandbox](https://github.com/dneprogall/quote-builder-w4-checks) showed Public. See the [dated provider review](M00-W4-eligibility-review.md) for support, quota sources and authorization. No project history, local documents or application files were published. The separate project destination `dneprogall/quote-builder` was untouched.

## Method and revision

Verification and documentation on local master at `6d52c169fb938aa9aef4a7f3980087ad1cf4c1c8` (initially clean, no remote). Local checks used `date -u`, `git status -sb`, `git rev-parse HEAD`, `git branch --list`, `git remote`, `git diff --check` and an inline Python link and evidence consistency check. GitHub operations used the web UI. Created the sandbox with README at `c0126392a6cf6e57c66755fd02b171f365d87196`, then added the [synthetic workflow](https://github.com/dneprogall/quote-builder-w4-checks/blob/3362e368686c535cb72e5542e24410713c71c366/.github/workflows/w4.yml) before protection. Initial base for all samples was `3362e368686c535cb72e5542e24410713c71c366`.

Each PR added one text line in its own file from a codex/ branch. Event was `pull_request` targeting main on standard GitHub-hosted `ubuntu-24.04` runners with `permissions: {}`. No checkout, external actions, secrets, artifact uploads or caches were used. The probe used echo, exit 1, a job condition or sleep 150 with manual cancellation. The always-running aggregate used python3 to require success for each expected key in the needs results. Missing means an extra expected key absent from that map. This does not simulate a workflow that never starts. Runner image revisions and remaining storage were not measured.

## Observed controls before advancing main

PR 1 registered the check. Created and re-opened the classic main rule, matching one branch. Required PR, GitHub Actions as source for **W4 Quality Gate**, up-to-date branch, conversation resolution and no bypass including administrators were enabled. Force pushes, deletion and linear history were disabled. The editor offered only a new branch for subsequent changes. Restrictions were inspected without attempting direct pushes, force pushes or deletion. Merge commits were enabled alongside squash and rebase, so explicitly select a merge commit. Required approving reviews were off for the solo account. Owner review is procedural and cannot be supplied by the agent.

| PR | Head SHA | Actions run | Probe | Required gate | Merge button |
|---|---|---|---|---|---|
| [1 positive](https://github.com/dneprogall/quote-builder-w4-checks/pull/1) | `4426bbdbbf1c32beb2df0f5e9c04b000ab7e18b7` | [50738421054](https://github.com/dneprogall/quote-builder-w4-checks/actions/runs/50738421054) | Success | Success | Enabled |
| [2 failed](https://github.com/dneprogall/quote-builder-w4-checks/pull/2) | `7d55c3c97be151fc0a09f15cbe380206734d09c9` | [50738567554](https://github.com/dneprogall/quote-builder-w4-checks/actions/runs/50738567554) | Failure | Failure | Disabled |
| [3 skipped](https://github.com/dneprogall/quote-builder-w4-checks/pull/3) | `e0920f36a8ae399c8581793fb6c79cfdc3dbbd0d` | [50738581919](https://github.com/dneprogall/quote-builder-w4-checks/actions/runs/50738581919) | Skipped | Failure | Disabled |
| [4 missing](https://github.com/dneprogall/quote-builder-w4-checks/pull/4) | `d07e32c942e1754a171376158c2ae1374c95b02f` | [50738597404](https://github.com/dneprogall/quote-builder-w4-checks/actions/runs/50738597404) | Success | Failure | Disabled |
| [5 baseline](https://github.com/dneprogall/quote-builder-w4-checks/pull/5) | `699b6df6293f8931584da3fc147e3353cbc9e223` | [50738619416](https://github.com/dneprogall/quote-builder-w4-checks/actions/runs/50738619416) | Success | Success | Enabled |
| [6 cancelled](https://github.com/dneprogall/quote-builder-w4-checks/pull/6) | `d6df2155d5d41d4d96a22b9d0b582a13cf61c57a` | [50738635074](https://github.com/dneprogall/quote-builder-w4-checks/actions/runs/50738635074) | Cancelled after 47s | Failure | Disabled |

**Passed** for positive and four negative samples. After cancellation the gate initially waited, then failed. On PR 1 the [test conversation](https://github.com/dneprogall/quote-builder-w4-checks/pull/1#discussion_r4997454723) changed eligibility from enabled to blocked with “All comments must be resolved.” Resolving it restored eligibility with the same head and passing checks.

## Current-base experiment on 2026-12-21

Resumed from clean local master at `20524a00216749fa6a5612d3ec2072d79bbe6e7f`. The owner confirmed review and authorized a merge commit for PR 5 in chat. In the GitHub web UI, verified main at `3362e36`, the exact PR 5 head listed above, both passing checks, no conflicts and the sole addition of `baseline.txt` containing “Synthetic W4 control for baseline”. Selected Merge pull request and Confirm merge. GitHub closed PR 5 as merged. The [merge commit](https://github.com/dneprogall/quote-builder-w4-checks/commit/b13a7cb9369da1aae1ed8733ae7dfe60c3bd070d) lists the original main and PR 5 head as its two parents in that order.

| PR 1 observation | Checks | Merge button |
|---|---|---|
| Original head `4426bbd` after PR 5 merged | Two successful checks, “This branch is out-of-date with the base branch” | Disabled |
| Update branch merged main into codex/positive at [d82f715](https://github.com/dneprogall/quote-builder-w4-checks/pull/1/commits/d82f7157189bf2fa28e1f8061d362ebf4c3c1eed) | One running, required gate expected | Disabled |
| Same updated head after [run 50761835388](https://github.com/dneprogall/quote-builder-w4-checks/actions/runs/50761835388) | Probe and W4 Quality Gate succeeded, no conflicts | Enabled |

Only PR 5 merged into main. PRs 1–4 and 6 remain open. No branches were deleted. Retain strict base checks, the fail-closed aggregate and separate owner review. Revalidate on the actual project before relying on these controls, including before TASK-0019. This exercise does not accept ADR-0018 or EB-001 or change task status.
