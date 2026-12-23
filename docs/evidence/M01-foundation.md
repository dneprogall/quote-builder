---
id: EVID-M01-FOUNDATION
title: Local foundation verification
type: evidence
status: Draft
scope: M01 / local implementation
---
# Local foundation verification

On 2026-12-21 the owner accepted [SPK-04](M01-SPK-04.md) and [SPK-05](M01-SPK-05.md) at `12ddf63`, approved every matrix version and authorized M01 implementation until the next decision. TASK-0010 adoption recorded. Local branch codex/m01-foundation, EB-001 at adf65d1, macOS 26.7.3 arm64, Node 26.15.1, pnpm 12.30.1. Each section identifies its parent. Its introducing commit contains the checked files. Reviewed staged diffs and used git diff --cached --check. No remote work, CI or merge claim.

## TASK-0011 from 12ddf63

Preserved the existing repository. Verified MIT body against the local MIT specimen, holder against CR-0001 and year against initial Git commit 9183650 (2026-12-18). Checked .nvmrc, packageManager and engines against the approved matrix. Initial offline resolution lacked pnpm metadata. Online pnpm install --lockfile-only --no-frozen-lockfile and clean pnpm install --frozen-lockfile exited 0. Identical lock SHA-256 before and after (2b2cce62ac697b1f61a067dc4ad1e00cd8443a9af1a9c0cd01e9fb491e95fb21). Configuration and documentation only, no behavioral RED. Existing tracked Finder metadata remains outside this change. No application dependencies yet.

## TASK-0012 from 1b53ecd

Approved TASK-0012 rows only. Clean temporary pnpm install --offline --frozen-lockfile passed with byte-identical lock. Isolated strict-null control (const label: string = null) failed with TS2322 using pnpm exec tsc -p and a copy of tsconfig.json. Valid pnpm build ran typecheck and Vite successfully. Checked dist for .map, sourceMappingURL, synthetic private and unused public markers, service-role marker and local home prefix. None found. Clean Chromium 161.0.8219.4 via the SPK-05 harness rendered the QuoteBuilder heading at 127.0.0.1:43896 and returned zero service worker registrations. No product behavior introduced.

## TASK-0013 from 822e82b

pnpm install --offline --frozen-lockfile preserved the lock. Its prepare output disclosed a sandbox denial writing Git config despite exit 0. Reran pnpm prepare with local Git permission and verified core.hooksPath=.husky/_ and an executable hook. pnpm lint, pnpm format:check and pnpm typecheck passed. In disposable Git roots, .husky/_/pre-commit separately rejected explicit any and malformed formatting with exit 1. A combined git commit also failed with no-explicit-any and Prettier diagnostics despite valid unstaged lint.ts. git write-tree was unchanged, cmp preserved worktree edits and an unrelated untracked file stayed intact. Restaging corrected files passed. Configuration checks use these separate controls instead of a product behavior RED.

## TASK-0014 from e71fab1

With import collection only, node --test scripts/architecture.test.mjs passed the valid graph and failed 19 negative assertions. After enforcement, 20 passed. Two additional controls failed for generated types inside domain and a feature adapter importing another feature's internals. Final pnpm test:architecture passed all 22 and the real src scan. The CLI separately exited 1 on a temporary domain SDK import. ESLint and Prettier passed. Tests name the input and expected rule. DS-049–053 checks include JSX controls, headless imports and representative color, spacing and primitive patterns. Static patterns cannot establish semantic reuse, permitted token spacing or computed imports. Review these on every feature diff. Current entry has no feature controls.

## TASK-0015 from b6edbc5

Reviewed TST-005 and TST-046 before configuration. All src JS/TS modules including the entry count toward V8 reports. Enforce 85% branches per src/shared/lib file, the shared utilities location in the architecture. No product utilities or finance engine yet. Revisit all future protected module paths before introduction.

pnpm test initially failed with Start instead of Done for the synthetic click. Added local state, retained assertions, formatted and reran. Isolated incorrect expectation (1 versus 2) exited 1. pnpm test:coverage passed three tests including missing-root and mounted-heading cases. Only src/main.tsx contributed (3/3 lines, 2/2 branches). pnpm test:coverage-controls verifies the same config with temporary modules. Normalized the temporary root via realpath after an initial report lookup error. Observed 17/20 branches passed and 16/20 failed, neighbor 100% in both runs. No global average used. pnpm typecheck, lint and format:check passed. Reran prepare with Git permissions after sandbox warning and checked the hook. No test exclusions or threshold changes.

## TASK-0016 from dfee985

pnpm test:e2e typechecked and built the entry (JS SHA-256 d9299ab6ccf05795656e8a32877ecce5b8b0c915f97c10d3f0b5ec575b9bb878). Playwright 1.66.1 waited for the strict loopback preview at 127.0.0.1:43896 with reuse and retries disabled. Chromium Headless Shell 161.0.8219.4 passed 1/1 with no backend, page errors or service workers. An isolated copy of the test targeted heading Incorrect sentinel on the same dist and failed toBeVisible with exit 1. Temporary copy had no .git for prepare. Server teardown verified by binding the same port after exit. Only synthetic assertion context retained. This is harness verification. The TST-034 journey remains pending.

## Handoff after TASK-0016

TASK-0017 requires SPK-06 permission, validation of Docker and Supabase CLI, and explicit disposable local and CI reset scope. Neither executable appeared on PATH. No remote configured. No database action, global installation or publication performed. TASK-0018 through TASK-0020 depend on this work. Keep real CI evidence separate from local passes.

## TASK-0018 from 037f48e

2026-12-22, implementation on codex/m01-foundation, same baseline and host as above. The owner authorized creation, repeated resets and removal of a new isolated synthetic database after [local](M01-SPK-06-local.md) and [CI](M01-SPK-06-ci.md) validation. Reviewed [task scope](../implementation/tasks/M01/TASK-0018.md), DAG, M01 readiness, TST-008/029/030, ARC-053 and ADR-0004/0014/0017. No dependency, product schema, hosted database or remote changes.

### Refusal before mutation

The initial guard failed 18 negative assertions. A further test exposed unhandled DB environment overrides. The OS home check initially missed a substituted home. Tests also reproduced incorrect rejection of the CLI version cache and Docker locks. Final pnpm test:db-guard passed 24/24, including missing, unknown and hosted targets with zero execution callbacks and drift in every ownership field. With port 58482 occupied the SSH forward failed before startup and the engine stayed empty. After VM deletion the pinned invocation failed at socket lookup.

### Real database

Followed the [replay procedure](../../tests/database/README.md) with Colima 0.10.3, Lima 2.3.1, Docker CLI 29.10.2, guest Docker 29.5.2, Supabase CLI 3.7.0 and PostgreSQL 17. Used a dedicated qb18 profile, empty engine pinned by UUID, no mounts, loopback SSH only and four preloaded spike images. No other containers or volumes. Recovery from the versioned migration and seed only. Checked random project identity, labels, mount, health, port and inputs before each reset and removal.

An initial text check misread quoted column names. Replaced it with strict TypeScript row equality while retaining byte comparisons. After a successful preliminary run, automatic review rejected a rerun under a substituted HOME. The final harness requires the real OS home and checks for personal connection settings. CLI metadata caused two safe stops. The second retained a database. Rechecked labels, volume, health, project and SQL before scoped removal with supabase stop --project-id qb185bd44f060716 --no-backup. Another run exposed a working directory removed before SSH cancellation. Closed that forward explicitly and moved directory cleanup after cancellation.

Final `pnpm test:db --target=qb18` passed in 23.14 s for qb18e333ddc47d9f. Supabase db start and two db reset operations each yielded migration 20261222000100 and exactly two seed rows. Each reset removed a newly inserted third marker. Separate transactions checked authenticated A and B with synthetic subject claims and anon under SET LOCAL ROLE. Observed fixture-a, fixture-b and no rows respectively. Setup used postgres. This verifies SQL role visibility only. Auth sessions, application policies and Linux CI remain outside this task.

All three snapshots matched. SHA-256 values follow.

- pg_dump --schema-only --schema=qb_probe excluding only randomized psql restriction token lines `3e74adc18fb8de79447d2a2db7cd69d9e3b9524c38cc7f474a0aff66dad38048`
- Ordered owner and marker rows `17dc5381cca47955fee422dc3019e3af6a704e14eee54881462028e56c05e4b0`
- supabase gen types typescript --schema qb_probe `fcd239d1aa20a86e00d4d98ccc09ae76272a0f6cc26d1d48b287b935f68603ac`

Inspected unchanged database.ts outside Git and verified its digest. Both row fields are required strings. Confirmed empty container and volume lists, free port and removal of the disposable VM socket, instance and disk. Temporary inspection files and CLI cache remain outside Git.

### Regression and handoff

Passed pnpm lint, format:check, typecheck, test:architecture (22 plus source scan), test:coverage (3), test:coverage-controls (both expected outcomes), build and test:e2e (Chromium 1). No protected expectations, exclusions or thresholds changed. TASK-0019 requires owner authorization for publication and branch controls. No project CI or merge claim.
