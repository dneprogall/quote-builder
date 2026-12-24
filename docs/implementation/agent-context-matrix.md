---
id: PLAN-W6-CONTEXT
title: Required context manifest
type: procedural
status: Draft
scope: QuoteBuilder P0 / W6
---
# Required context manifest

## Preflight for every task

1. Read [AGENTS](../../AGENTS.md) and the owner's actual authorization. Record role, autonomy, scope, exclusions and expiry. Check the [baseline](../governance/engineering-baseline.md), [open items](../governance/open-items.md), [authority](../governance/documentation-policy.md) and [change control](../governance/change-control.md).
2. Inspect `git status -sb`, `git rev-parse HEAD` and relevant changes. Record exact paths and revisions, including any uncommitted inputs. Preserve other work. Check the [index](task-index.md), [milestones](milestones.md) and all applicable prerequisites in the [graph](dependency-graph.md).
3. Read the actual task specification. Only [M01](tasks/M01/) currently has individual files, [TASK-0009](tasks/M01/TASK-0009.md) through [TASK-0020](tasks/M01/TASK-0020.md). For baseline planning use the [handoff](local-handoff.md) and approved workstream. An index observation alone cannot authorize execution. Report missing specifications, decisions, criteria or inputs before affected work.
4. Search the [allocation](requirement-allocation-review.md) by complete task ID. Follow each applicable ID to the [matrix](../governance/requirements-traceability.md), its source, child checks, amendments and [ADR inventory](../decisions/README.md). Record decision status. Proposed ADRs cannot override owner decisions. Consult [validation timing](integration-register.md), [eligibility](eligibility-validation-plan.md), relevant [spikes](spikes/) and actual results. Stop on an active contradiction.
5. Review the affected code, contracts, tests and protected evidence. Map each acceptance criterion to its verification and check [strategy](../testing/testing-strategy.md), [quality gates](../testing/quality-gates.md), [integrity](../testing/test-integrity-policy.md), [coverage](../testing/test-coverage-matrix.md) and [fixtures](../testing/test-data-and-fixtures.md). Verify available package scripts, target, cost and environment before execution. Never infer runtime availability from a planning document.

## Additional context by affected surface

Combine rows where tasks overlap. Follow source links for narrower requirements. Each row names the context to revisit when that surface changes.

| Surface | Sources and decisions | Additional evidence or trigger |
|---|---|---|
| Foundation | [Architecture](../architecture/application-architecture.md), [dependencies](../architecture/dependency-compatibility.md), [configuration](../architecture/configuration.md), [security](../architecture/security.md), [CI](../deployment/ci-cd.md), [M01 readiness](m01-readiness.md) | Recheck VAL-003 and VAL-005, SPK-04–06, exact versions, project settings and actual CI revision. |
| Shell and routes | [Routing](../architecture/routing-and-navigation.md), [state](../architecture/state-management.md), [errors](../architecture/error-handling.md), [journeys](../product/user-journeys.md) | Recheck account, mode, cache and URL boundaries after navigation or lifecycle changes. |
| Identity and settings | [Authentication](../product/features/authentication.md), [adapter](../integrations/authentication-adapter.md), [profile](../product/features/profile-and-settings.md), [preferences](../governance/CR-0018.md), [threats](../architecture/threat-model.md) | VAL-006 and [SPK-07](spikes/SPK-07.md), local sessions and profile policies. |
| Clients and quotes | [Clients](../product/features/clients.md), [quotes](../product/features/quotes.md), [rules](../domain/business-rules.md), [models](../domain/domain-models.md), [use cases](../domain/application-use-cases.md), [conflicts](../governance/CR-0012.md), [search privacy](../governance/CR-0015.md) | Recheck caller scope, submitted snapshot, version, numbering, draft retention and search transport. |
| Data and ownership | [Contracts](../data/data-access-contracts.md), [schema](../data/database-schema.md), [functions](../data/database-functions.md), [mapping](../data/data-mapping.md), [adapter](../integrations/supabase-adapter.md) | Confirm local target, real A/B/anonymous roles, grants, RLS, rollback and concurrent operations after migrations. |
| Finance | [Calculations](../domain/financial-calculations.md), [ADR-0006](../decisions/ADR-0006-exact-decimal-financial-calculations.md), [transport](spikes/SPK-08.md) | Obtain independently approved TASK-0064 vectors and their revision. F01–F08 are candidates. Recheck precision, scale and protected expectations before use. |
| PDF | [Export](../product/features/pdf-export.md), [exporter](../integrations/pdf-exporter.md), [filename](../governance/CR-0020.md), [accessibility](../design/accessibility.md) | [SPK-10](spikes/SPK-10.md), confirmed revision, live contacts, preview and actual artifacts. |
| Dashboard and FX | [Dashboard](../product/features/dashboard.md), [rates](../product/features/exchange-rates.md), [provider](../integrations/exchange-rate-provider.md), [rounding](../governance/CR-0005.md), [period](../governance/CR-0007.md), [freshness](../governance/CR-0016.md) | VAL-004 and [SPK-09](spikes/SPK-09.md). Review financial rules, date boundaries and independent failures. |
| Demo and public entry | [Landing](../product/features/landing.md), [demo](../product/features/demo-mode.md), [adapter](../integrations/demo-adapter.md), [reset](../governance/CR-0025.md) | [SPK-11](spikes/SPK-11.md), common contracts, cross-tab isolation and storage recovery. |
| UI | [System](../design/design-system.md), [tokens](../design/design-tokens.md), [components](../design/component-catalog.md), [screens](../design/screen-specifications.md), [responsive](../design/responsive-design.md), [interactions](../design/interaction-patterns.md), [languages](../product/features/internationalization.md), [accessibility](../design/accessibility.md) | VAL-011 requires [owner-approved references](../design/visual-references.md) before affected screens. |
| System review | [Manual verification](../testing/manual-verification.md), [performance](../architecture/performance.md), [field evidence](../governance/CR-0024.md) | VAL-012 and [SPK-16](spikes/SPK-16.md), optimized build, environment and raw observations. |
| Release | [Infrastructure](../deployment/infrastructure.md), [environments](../deployment/environment-configuration.md), [CI](../deployment/ci-cd.md), [release](../deployment/release-process.md), [rollback](../deployment/rollback-process.md), [backup](../deployment/backup-and-recovery.md), [readiness](../deployment/readiness-checklist.md), [risk](../deployment/risk-register.md), [runbooks](../deployment/runbooks/) | VAL-001–003 and VAL-007–010. Reconfirm selected main revision, artifact, target, current backup and explicit action-specific authorization. |

## Handoff and freshness

Record missing context, branch, HEAD, tree state, owner decisions, task and applicable IDs, criteria, evidence and limitations. Distinguish work completed from checks still pending. State stop reason and exact resume conditions. Revalidate after a handoff, compaction, task or branch change, changed contract, failed assumption or resolved blocker. Recheck any evidence affected by a changed input. Authorization cannot be inferred from a handoff.
