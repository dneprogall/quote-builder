---
id: EVID-M01-SPK-06-CI
title: Disposable Supabase CI results
type: evidence
status: Draft
scope: M01 / TASK-0017 / SPK-06
---
# Disposable Supabase CI results

**Passed for SPK-06 on 2026-12-22.** The owner explicitly authorized the public [synthetic repository](https://github.com/dneprogall/quote-builder-spk06-checks) and CI experiment, including destructive checks on disposable runner databases. Local input was clean codex/m01-foundation at `e6b305d3b75106be369dbf704671aad51a55963b`, EB-001 at adf65d1. This completes the CI portion of [TASK-0017](../implementation/tasks/M01/TASK-0017.md) alongside the [local results](M01-SPK-06-local.md). Scope ends at evidence collection. The next disposable database requires separate reset authority.

## Execution identity

The public [workflow](https://github.com/dneprogall/quote-builder-spk06-checks/blob/c38fb9cf1fdc42c9fb92035748a9e3f789c24d81/.github/workflows/spk06.yml) is the sole file at `c38fb9cf1fdc42c9fb92035748a9e3f789c24d81` (ci: exercise disposable Supabase lifecycle and failure controls). SHA-256 of the raw YAML was `bbaf2e09c1ae820880d5277153a997b6f852f45c2440249e0533fbc97efabdea`. Compared all three SQL inputs with the local fixture. No project checkout, credentials, external actions, uploaded artifacts or caches. Token permissions were empty. Neither project history nor W4 content was published.

Standard GitHub-hosted ubuntu-24.04 x86_64, runner image 20261129.29.1, preinstalled Docker client and engine 28.0.4, Supabase CLI 3.7.0, PostgreSQL 17.12. The [Linux archive](https://github.com/supabase/cli/releases/tag/v3.7.0) matched the GitHub release digest and local download (SHA-256 `d2e87eaf79f96dce47c3fbfb116e0e83afdd8d4bc8c5ef83261d4eb074e6b3c1`). No additional service or hosted Supabase project. [GitHub billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions) lists standard public runners as free. No paid runner requested. Runner tools are observations, not project dependency approvals.

## Observations

The GitHub web UI created the repository and workflow. Push ran the positive job and workflow_dispatch with controls selected launched both independent failures, with matrix fail-fast disabled. The public GitHub jobs endpoint supplied revision and job IDs. Its cached responses still showed in-progress states. Final results below come from completed job summaries, annotations and the Actions run list. No reruns or ignored failures.

| Job | Expected | Observed |
|---|---|---|
| [Run 1, lifecycle](https://github.com/dneprogall/quote-builder-spk06-checks/actions/runs/50991527525/job/157422989923) | Success | Passed. Startup 37.961 s. Four pgTAP checks passed. Added a third sentinel row. Local reset 5.873 s reapplied migration 20261222060000 and seed. All four checks passed again. Zero containers and volumes after cleanup. |
| [Run 2, assertion](https://github.com/dneprogall/quote-builder-spk06-checks/actions/runs/50991730358/job/157423656003) | Failure | Four initial passes. The extra row failed assertion 4, no residual rows. The EXIT trap verified cleanup. GitHub reported process exit 1. |
| [Run 2, unavailable](https://github.com/dneprogall/quote-builder-spk06-checks/actions/runs/50991730358/job/157423656418) | Failure | Four passes before and after replay. After teardown the real test command failed with ECONNREFUSED at 127.0.0.1:54322. GitHub reported process exit 1. |

Run 2 remains red by design. The application was unchanged, so product RED/GREEN does not apply. These failure controls verify CI-026 at the job boundary. The separate TASK-0019 aggregate and branch protection checks still apply.

## Safety and resource checks

Before startup, each fresh runner checked for an empty Docker inventory and ran six inert rejection probes against a local-only guard. Missing input, competing remote selection, TCP endpoint, different project, foreign host and wrong port failed before any database call. The accepted path required the runner Unix socket, project qb06ci, exact loopback endpoint, unchanged hashes and absence of a project link or local env files. Before reset and cleanup the workflow checked container and volume names, project labels and port. SQL assertions targeted postgres and checked migration data, seed and row count. The lifecycle job used supabase db start, supabase test db, supabase db reset and supabase stop --project-id qb06ci --no-backup. All three jobs confirmed no remaining containers or volumes. No hosted or mocked fallback.

The PostgreSQL image digest matched the local run. The positive job sampled 69.42 MiB of 15.33 GiB and 0.12% CPU for the DB, a 70.46 MB volume and 6.028 GB of images across the runner, including preinstalled images. These are snapshots. The checks cover ARC-053, ARC-088–089, INF-017, INF-023 and TST-029–030 within the disposable scope. No application schema, RLS, production recovery, project CI acceptance or Gate B approval is inferred.
