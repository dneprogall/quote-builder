---
id: EVID-M01-SPK-06-PREFLIGHT
title: Local database tooling preflight
type: evidence
status: Draft
scope: M01 / TASK-0017 / VAL-005 extension
---
# Local database tooling preflight

2026-12-22, codex/m01-foundation, clean input `e0bb88b501db1a83edacfbb5041b155602435e59`, EB-001 at adf65d1. The owner authorized local SPK-06 with disposable synthetic data, reset and removal of that new database only. Remote operations and CI are outside this permission. [TASK-0017](../implementation/tasks/M01/TASK-0017.md) requires accepted VAL-005 for its tools. The [previous matrix](M01-SPK-05.md) deferred database tools. The [integration register](../implementation/integration-register.md) requires checking later additions.

**Authorization Required.** Recommend the following versions for isolated local use. No package has been added to the repository or globally installed. The Docker client version does not identify the guest engine. Verify engine version, image provenance, digests and resource usage on the disposable VM before database operations.

| Candidate | Purpose | License | Homebrew arm64_tahoe SHA-256 |
|---|---|---|---|
| [colima 0.10.3](https://formulae.brew.sh/formula/colima) | Isolated Docker VM profile | MIT | `a9dfd1fa0a4aee62fef75974f39f174e4da774f7ba495c43dd0bcc23633381b8` |
| [lima 2.3.1](https://formulae.brew.sh/formula/lima) | Colima virtualization dependency | Apache-2.0 | `744c7e0b30b4d3db3c6799617335e626c8f2169edbceb947a8336074c8c056c0` |
| [docker 29.10.2](https://formulae.brew.sh/formula/docker) | Local Docker client | Apache-2.0 | `bb43be3349c8119b12e9fa471b8e6753f7d71143a78cb3e5d47698d34c138aca` |
| [supabase 3.7.0](https://formulae.brew.sh/formula/supabase) | Local database commands | MIT | `beefa91130642823c27f9f675ec577126273887340f4a8b545bef51d98a1e426` |

## Validation on Apple Silicon

- macOS 26.7.3 arm64. `sysctl kern.hv_support hw.memsize hw.ncpu` returned 1, 17179869184 and 8 after authorized retry outside the sandbox. `df -h /private/tmp` reported 368 GiB free. Homebrew 6.0.19. No existing Docker, Lima, Colima or Supabase CLI detected on PATH. No Git remote.
- Accessed the linked Homebrew records and their formula JSON on 2026-12-22. All four were stable, enabled and unmarked for deprecation. Colima depends on Lima. No npm peers, frontend, browser or ESM changes apply. Use the open-source CLI and local VM at zero service cost. No Docker Desktop subscription or hosted resource is needed. See [Colima](https://github.com/abiosoft/colima), [Lima](https://github.com/lima-vm/lima), [Docker Engine](https://docs.docker.com/engine/) and [Supabase CLI](https://supabase.com/docs/reference/cli/supabase-db-reset).
- Ran `brew fetch --bottle-tag=arm64_tahoe colima lima docker supabase` with auto-update and analytics disabled. Python hashlib verified all four hashes before filtered extraction into a fresh temporary directory. Used an empty environment with explicit PATH, disposable HOME and Docker config, disabled telemetry and an absolute Unix socket for the isolated qb06 profile. `colima version`, `limactl --version`, `docker --version`, `supabase --version` and `limactl info` exited 0. Versions matched the table. Colima supports VZ, disabling mounts and disabling default context activation.
- Reviewed published GitHub repository advisories on 2026-12-22 for [Colima](https://github.com/abiosoft/colima/security/advisories), [Lima](https://github.com/lima-vm/lima/security/advisories), [Docker CLI](https://github.com/docker/cli/security/advisories) and [Supabase CLI](https://github.com/supabase/cli/security/advisories). The GitHub API returned 0, 4, 2 and 0 respectively. No listed affected range included these versions. This limited check does not cover guest images, transitive components or unpublished issues.
- In an empty directory `supabase init` exited 0 and generated config.jsonc (project ID empty, PostgreSQL major 17, DB port 54322). No project link. Inspected help for db start, db reset, test db and stop. This CLI defaults reset to local and offers a remote option. Never forward arbitrary arguments or use an all-project cleanup. Inspect the exact socket, stack, project ID and container labels independently before reset.

## Limits and handoff

`docker version` and `supabase status` both exited 1 at the expected absent local socket. A temporary Python status-only probe rejected absent host, competing target, nonlocal TCP URI, remote flag and mismatched project ID with zero command invocations. With the exact profile socket and ID it required status exit 1 and the expected socket in diagnostics. This tests selection and local unavailability only. Repeat with the actual database guard and CI job. No behavioral change to the project or product RED/GREEN.

SPK-06 remains open. VM startup, synthetic migration, real pgTAP assertions, reset, replay, resource measurement and teardown are Not Run pending acceptance of this tool set. Use a dedicated profile without host directory mounts, SSH agent forwarding or default context changes. Confirm loopback isolation and no existing data before mutation. The fixture must be reproducible from synthetic inputs alone. No CI run, hosted fallback or paid service. TASK-0018–0020 remain gated. Relevant checks are ARC-053, ARC-088–089, CI-026, INF-017, INF-023 and TST-029–030.
