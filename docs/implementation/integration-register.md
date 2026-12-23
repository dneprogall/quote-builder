---
id: PLAN-W5-INTEGRATIONS
title: Integration register and validation timing
type: procedural
status: Draft
scope: M00 / W5 / P0
---
# Integration register and validation timing

Use the [task index](task-index.md) for lifecycle, [graph](dependency-graph.md) for task edges, [allocation](requirement-allocation-review.md) for obligation owners and [validation register](../governance/open-items.md) for results. These are review locations and evidence requirements. No result, authority or new API follows from a row. Recheck each boundary after a relevant change. The earliest applicable gate wins even if a verification task has a later milestone label.

## Validation entry points

The task in the second column produces or collects evidence. Do not require a spike to have passed itself before research starts. Require authorization, safe inputs and the applicable upstream gates. Adoption and hosted operations need separate owner decisions.

| Validation and investigation | Evidence task | First use and repeat conditions |
|---|---|---|
| VAL-001 [SPK-01](spikes/SPK-01.md) | TASK-0004 | Check current account capacity before hosted Supabase use at TASK-0151 or earlier. Keep local work isolated. |
| VAL-002 [SPK-02](spikes/SPK-02.md) | TASK-0004 | Confirm Pages Free and Direct Upload before hosting at TASK-0151 and before deployment. |
| VAL-003 [SPK-03](spikes/SPK-03.md) | TASK-0004 | Verify project rules, PR restrictions, runner and storage limits before reliance, including TASK-0019. Sandbox evidence cannot certify another repository. |
| VAL-005 [SPK-04](spikes/SPK-04.md) | TASK-0009 | Validate runtime and package manager before the dependency matrix. |
| VAL-005 [SPK-05](spikes/SPK-05.md) | TASK-0010 | Check exact candidates before TASK-0011 and each later adoption or version change, including PDF, browser and DB tooling. |
| [SPK-06](spikes/SPK-06.md) | TASK-0017 | Require real ephemeral local DB CI and nonlocal target refusal before migration harness and Gate B. |
| VAL-011 [visual references](../design/visual-references.md) | TASK-0035 | Owner approves both themes for Dashboard and Quotes List before affected UI, including TASK-0084 and TASK-0124–0127. |
| VAL-006 [SPK-07](spikes/SPK-07.md) | TASK-0037 | Prove secure password change before dependent auth work. No SMTP or hosted fallback. |
| [SPK-08](spikes/SPK-08.md) | TASK-0065 | Before decimal persistence, verify raw scale rejection and maximums through actual local RPC and readback. Recheck final schema. |
| [SPK-11](spikes/SPK-11.md) | TASK-0066 | Prove cross-tab locking and reset behavior before any dependent demo write. Repeat against the actual adapter. |
| [SPK-10](spikes/SPK-10.md) | TASK-0107 | Require actual selectable Cyrillic multipage output before renderer adoption. |
| VAL-004 [SPK-09](spikes/SPK-09.md) | TASK-0117 | Check browser access, terms, dates and all 90 directed pairs before FX adoption. |
| VAL-012 [SPK-16](spikes/SPK-16.md) | TASK-0146 | Establish approved conditions before dependent measurements, including earlier performance claims. Apply [CR-0024](../governance/CR-0024.md) per metric. |
| VAL-007 [SPK-12](spikes/SPK-12.md) | TASK-0152 | Before routing acceptance, inspect actual status, body, MIME and headers for deep links and missing assets. |
| VAL-008 [SPK-13](spikes/SPK-13.md) | TASK-0153 | Before preview reliance, inspect actual routes, network, headers and bundle for isolation. |
| VAL-009 [SPK-14](spikes/SPK-14.md) | TASK-0154 | Before any risky migration or release, verify scope and isolated recovery. Repeat for the current schema and intended target. |
| VAL-010 [SPK-15](spikes/SPK-15.md) | TASK-0155 | Rehearse metadata before candidate finalization. Verify the same artifact through smoke and tagging. |

## Integration evidence

| Boundary | Review location | Evidence to retain |
|---|---|---|
| Foundation and [CI](../deployment/ci-cd.md) | TASK-0019, TASK-0020 | Frozen install, negative architecture fixtures, failed aggregate cases, real local DB job, project settings, exact CI revision and owner review. |
| [Shell and state](../architecture/state-management.md) | TASK-0036, TASK-0051 | Inspect selected ports and caches during restoration, redirects, logout and late responses. Check keyboard navigation, themes and languages. |
| [Auth](../integrations/authentication-adapter.md) and profile | TASK-0051 | Interrupt signup, resume once, retry initialization, change password and switch users during preference save. Inspect separate public settings. |
| Clients and [Supabase](../integrations/supabase-adapter.md) | TASK-0063, TASK-0106 | Inspect search transport and logging before real data. Verify stale edits, opaque URL recovery, related quotes and FK races after quote integration. |
| [Financial engine](../domain/financial-calculations.md) and [RPC](../data/database-functions.md) | TASK-0073, TASK-0082, TASK-0141 | Compare approved independent vectors to calculations and local readback. Race numbering and updates, inspect rejected direct writes and rollback of header, lines and counter. |
| [Quote workflows](../domain/application-use-cases.md) | TASK-0106 | Verify delayed saves, duplicate, reordering, dirty guard, stale actions and invalidation of lists, details and related records. Verify dashboard refresh once integrated. |
| [Document exporter](../integrations/pdf-exporter.md) | TASK-0116, TASK-0145 | Compare confirmed revision and live contacts against preview and actual PDF. Fail save and export separately. Verify demo output after adapter integration. |
| [FX provider](../integrations/exchange-rate-provider.md) and [dashboard](../product/features/dashboard.md) | TASK-0128 | Compare exact currency groups across partial UTC months, stale and missing rates. Check editor and details against originals and verify PDF exclusion. |
| [Demo](../integrations/demo-adapter.md) and [contracts](../data/data-access-contracts.md) | TASK-0135, TASK-0138, TASK-0139 | Run common cases on local Supabase and browser storage. Race reset, edits and quota failures. Inspect network and old-dataset rejection. |
| Isolation and [system gates](../testing/quality-gates.md) | TASK-0140, TASK-0150 | Test A/B/anonymous grants and known foreign IDs. Collect coverage by module, manual evidence, performance, artifacts, risk decisions and revision-bound regression results. |
| [Release](../deployment/release-process.md) and [rollback](../deployment/rollback-process.md) | TASK-0156, TASK-0157, TASK-0158, TASK-0159 | Bind approved target, revision, artifact, backup and migration evidence to synthetic smoke. Stop on failure. Preserve recovery evidence. Obtain separate stable acceptance. |
| Public documentation | TASK-0137, TASK-0150, TASK-0160 | Prepare synthetic screenshots, English case study and README before Gate C. Review final sanitized publication evidence separately from release acceptance. |

## Browser journeys

Apply both the success and recovery tables in [user journeys](../product/user-journeys.md). TASK-0142 exercises the integrated flows. Add the applicable critical Chromium path to PR checks as features appear. Keep separate real DB, manual, browser and artifact evidence.

| Journey | Feature checks | Recovery observation |
|---|---|---|
| UJ-001 | TASK-0138 | Corrupt or full storage, explicit reset and stale tab protection |
| UJ-002 | TASK-0051 | Interrupted initialization restores one profile |
| UJ-003 | TASK-0051, TASK-0128 | Expired session clears private state before safe re-entry |
| UJ-004 | TASK-0063, TASK-0106 | Stale edit retained and referenced deletion denied |
| UJ-005 | TASK-0106 | Correct collision or excessive discount without partial persistence |
| UJ-006 | TASK-0106 | Newer input survives late or failed save |
| UJ-007 | TASK-0106 | Restore valid filters and renew conflicted actions |
| UJ-008 | TASK-0116 | Save failure blocks export, render retry uses saved revision |
| UJ-009 | TASK-0128 | Restore failed section without showing partial money |
| UJ-010 | TASK-0051, TASK-0135 | Reject late preference response after account switch |
