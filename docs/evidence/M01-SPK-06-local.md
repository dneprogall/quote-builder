---
id: EVID-M01-SPK-06-LOCAL
title: Disposable local Supabase database
type: evidence
status: Draft
scope: M01 / TASK-0017 / SPK-06 local only
---
# Disposable local Supabase database

**Local checks passed on 2026-12-22. CI Not Run.** The owner accepted all four [preflight versions](M01-SPK-06-preflight.md) at `7c199f20c7c0b31aed3b4990e3fae9db780bcf7b` for local use, including the separate VAL-005 decision. Input was clean codex/m01-foundation at this revision, EB-001 at adf65d1. Research authority covered a disposable database with synthetic migration, tests, reset and cleanup. No remote or hosted actions. [TASK-0017](../implementation/tasks/M01/TASK-0017.md) requires separate CI evidence and authorization before TASK-0018. No production harness or product change, so application RED/GREEN is inapplicable.

## Isolation and tooling

macOS 26.7.3 arm64. Verified Colima 0.10.3, Lima 2.3.1, Docker CLI 29.10.2 and Supabase CLI 3.7.0 from isolated binaries. Used env -i with dedicated HOME, XDG_CONFIG_HOME, Docker config, explicit Unix socket and telemetry disabled. No inherited service credentials, project link or repository mount. Colima used the XDG path under the temporary home. Verified the actual socket via colima status before selecting it. Guest Docker Engine 29.5.2 aarch64, 2 CPUs, 4 GiB, 24 GiB data disk. Colima default VZ image cache SHA-256 `1fc0354f4f99734ce3886628cc7af8b0437c1a1d391b126bd09cba0df35ee53f` observed locally. No custom image or validation override.

The initial VM boot took 59.71 s. Review found automatic forwarding rules with wildcard binds. Before any database work, stopped the empty VM and restarted it with forwarding disabled (11.18 s). Final launch command:

```sh
colima start qb06 --runtime docker --vm-type vz --cpus 2 --memory 4 --disk 24 --mount none --activate=false --ssh-config=false --ssh-agent=false --network-address=false --port-forwarder none
```

Confirmed empty docker ps -aq and docker volume ls -q, default networks only, dedicated engine name colima-qb06 and matching engine ID across probes. No reachable guest network address. Used the VM's own SSH configuration and control connection for `ssh -O forward -L 127.0.0.1:58462:127.0.0.1:58462`. Docker bound port 58462 inside the VM. On the Mac, lsof showed only SSH listening on IPv4 loopback. Configured the unlinked temporary config.jsonc with project ID qb06g9cohr, port 58462, shadow 58460, PostgreSQL major 17. Only the synthetic SQL below was used. No backup was required for this explicitly disposable dataset.

## Command outcomes

| Command or control | Result |
|---|---|
| Python guard before live checks | Six inert selections rejected before the connection callback. Missing input, competing remote flag, TCP Docker endpoint, wrong project, nonlocal DB host and wrong port. The positive path checked the exact Unix socket, project and port tuple, wrapper and config hashes, absence of a link and environment files, engine identity and single expected container. This temporary guard is not a reusable project safety control. |
| `supabase db start` | Exit 0 in 73.25 s including pulls. One healthy container, supabase_db_qb06g9cohr, and matching volume. Checked project labels, image and migration ID 20261222060000. |
| `docker exec` with `psql -X -U postgres -d postgres -v ON_ERROR_STOP=1` | PostgreSQL 17.12. Confirmed migration history and rows (1, synthetic) and (2, seed). |
| `supabase test db` | First invocation returned 1 with NOTESTS because the guest had no host mounts. A shell variable collision stopped the first copy before SSH. Renamed the variable and copied only the unchanged test to the matching guest path. Identical SHA-256 on both sides. Test then returned 0 in 0.80 s, one file and four passing assertions. |
| Negative data control | Inserted (3, erase-on-reset) into qb06.sample in the verified container. Same test returned 1, failing only assertion 4, no residual rows. |
| `supabase db reset` | Rechecked engine, project labels, health, sole volume, migration history, fixture hashes and all three values before reset. CLI selected local stack 127.0.0.1:58462. Exit 0 in 6.27 s. Migration and seed reapplied. Only original rows 1 and 2 remained. |
| `supabase test db` | Same unchanged file, four passes, exit 0 in 0.52 s. |
| `docker stats --no-stream`, `docker system df` | After replay, database 68.29 MiB of 3.813 GiB and 0.09% CPU at sample time. Images 4.831 GB, volume 70.47 MB. No peak usage claim. |
| `supabase stop --project-id qb06g9cohr --no-backup` | Exit 0 in 0.79 s after identity and data recheck. No remaining containers or volumes. Cancelled the specific SSH tunnel and checked port release. |
| `supabase test db` after removal | Exit 1 with ECONNREFUSED at 127.0.0.1:58462. No mock, alternate service or hosted fallback. CI failure propagation still requires a real job. |
| `colima stop qb06`, `colima delete qb06 --data --force` | After checking the empty disposable engine, stopped in 3.39 s and deleted in 0.75 s. Verified VM directory, socket and data disk absent. Temporary binaries and download caches are outside the repository. |

## Observed public.ecr.aws/supabase images

- `postgres:17.12.0.009@sha256:284152f16ba3f38a86092f53e7b9b7a42a32d01ef9f1f23d430413a1af3b22a5`
- `realtime:v2.191.0@sha256:cfa2aa59b40cd625df518a0e235fb72903da8aa6ac6169821054583ff0cf1c94`
- `storage-api:v1.112.4@sha256:a312c1b1b0b241fe9bdddcd53f006056d9660db1c9e2e2bcca2180db0e0a77e8`
- `gotrue:v2.199.0@sha256:85c8323c05854ba911a8b2968c513e7e1b4cf7ebf75a30124ae923e7127cf01f`
- `pg_prove:3.36@sha256:eda7c5e68719e9c8287e78c017118407b48df904a51c935f5ab6098b8c0bc6bc`

## Synthetic inputs

`migrations/20261222060000_probe.sql`

```sql
create schema qb06;
create table qb06.sample (id integer primary key, note text not null);
insert into qb06.sample values (1,'synthetic');
```

`seed.sql`

```sql
insert into qb06.sample values (2,'seed');
```

`tests/database/probe.test.sql`

```sql
begin;
create extension if not exists pgtap with schema extensions;
set local search_path=public,extensions;
select plan(4);
select is(current_database()::text,'postgres','intended database');
select is((select note from qb06.sample where id=1),'synthetic','migration');
select is((select note from qb06.sample where id=2),'seed','seed');
select is((select count(*)::int from qb06.sample),2,'no residual rows');
select * from finish();
rollback;
```

## Remaining evidence

ARC-053, ARC-088–089 and TST-029–030 have local isolation and failure observations. CI-026 still needs a real failed job. INF-017 and INF-023 remain zero spend and no hosted Supabase project. Repeat with an explicitly authorized ephemeral Linux runner, verified versions, synthetic data, least privilege and sanitized logs. Record workflow revision, job IDs, startup, resource use, test counts, reset, teardown and negative job outcomes. No project history transfer or W4 sandbox reuse is authorized.
