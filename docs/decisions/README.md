---
id: ADR-INDEX
title: Decision Index
type: informative
status: Draft
scope: QuoteBuilder
---
# Decision Index

The project owner accepted ADR-0001 through ADR-0022 together on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. Original working decision dates remain unknown. The alternatives reflect a later reconstruction. The [W6 context review](../evidence/M00-W6-context-review.md) maps agent controls to relevant decisions and procedural sources.

## W8 decision set

The decision column reproduces the substance of the current records. The linked files contain alternatives, limitations, verification and reconsideration triggers. A decision on architecture leaves technical validation, package adoption, remote operations and implementation authorization separate. See [EBC-07](../governance/engineering-baseline.md) and the [review](../evidence/M00-W8-review.md).

| Record | Decision |
|---|---|
| [ADR-0001](ADR-0001-feature-first-clean-boundaries.md) | Use feature-first modules with pure domain, application ports, presentation and infrastructure boundaries. Explicit composition and public feature entry points. |
| [ADR-0002](ADR-0002-frontend-technology-and-dependency-adoption.md) | React, strict TypeScript, Vite and pnpm are the selected direction. Node 26 LTS preferred with conditional Node 24 fallback. Exact versions remain gated. |
| [ADR-0003](ADR-0003-state-ownership-and-pessimistic-writes.md) | TanStack Query owns persisted state, React Hook Form owns drafts, URL owns list parameters, pure functions derive totals. Zustand only for justified shared UI state. Confirm writes before success. |
| [ADR-0004](ADR-0004-managed-backend-and-owner-isolation.md) | Use Supabase Auth/Postgres with owner-scoped RLS, grants and ownership constraints. No custom backend or browser service-role key. |
| [ADR-0005](ADR-0005-atomic-quote-persistence-and-concurrency.md) | Save quote aggregate atomically through RPC. Enforce expectedVersion, owner-scoped unique numbers and rollback. |
| [ADR-0006](ADR-0006-exact-decimal-financial-calculations.md) | Use exact decimal arithmetic and currency-specific HALF_UP rounding. Frontend domain engine is calculation authority, database enforces structural constraints. NUMERIC persistence and lossless transport required. |
| [ADR-0007](ADR-0007-production-and-demo-repository-parity.md) | Share behavioral repository contracts with separate adapters and QueryClients. Clear private state on logout/account switch. |
| [ADR-0008](ADR-0008-browser-local-demo-persistence.md) | Use isolated versioned localStorage with synthetic seed and explicit reset. Web Locks is a candidate, fail safely if concurrency cannot be guaranteed. |
| [ADR-0009](ADR-0009-authentication-scope-and-password-change.md) | Email/password auth and secure password change P0. Verification/recovery/SMTP deferred. Warn users before signup. |
| [ADR-0010](ADR-0010-public-exchange-rate-provider-boundary.md) | Frankfurter v2 candidate behind provider interface. Public 24h cache and last-success fallback. No partial totals or persisted conversions. |
| [ADR-0011](ADR-0011-shared-document-model-and-client-pdf.md) | Shared provider-neutral saved document model for preview and PDF. Lazy client renderer candidate @react-pdf/renderer. Dirty Save & Export awaits save. |
| [ADR-0012](ADR-0012-shared-design-system.md) | Use shared semantic tokens and wrapped primitives, incremental delivery before feature use, light/dark themes. |
| [ADR-0013](ADR-0013-localization-and-accessible-responsive-ui.md) | EN/RU localization, WCAG 2.2 AA, responsive layouts and accessible alternatives to drag interactions. |
| [ADR-0014](ADR-0014-test-first-verification-and-real-integration.md) | Use meaningful test-first verification, independent financial goldens, risk-based coverage and mandatory real local database tests. |
| [ADR-0015](ADR-0015-protected-verification-surfaces.md) | Prohibit unilateral weakening of approved tests and gates. Suspected defects require owner-approved separate correction task and commit. |
| [ADR-0016](ADR-0016-zero-cost-infrastructure.md) | Strict $0. Max one hosted Supabase project. Cloudflare Pages Free static SPA and GitHub Free public repo. Local Docker permitted. |
| [ADR-0017](ADR-0017-environment-and-preview-isolation.md) | Local isolated test database. Preview demo-only without hosted private backend. Fail closed on unknown targets. |
| [ADR-0018](ADR-0018-protected-git-and-ci-workflow.md) | GitHub Flow protected main, owner review, merge commits, pinned actions, least privilege and fail-closed aggregate gate. |
| [ADR-0019](ADR-0019-revision-bound-production-release.md) | Owner authorizes exact main revision. Build, applicable backup, migration, DB verification, frontend deployment, smoke, record and stable tag. |
| [ADR-0020](ADR-0020-forward-recovery-and-local-backups.md) | Prefer forward database correction. Frontend rollback only if schema-compatible. Manual encrypted local backups before risky migrations. Production restore separately authorized. |
| [ADR-0021](ADR-0021-performance-budgets-and-lazy-loading.md) | Apply approved bundle and operation budgets, lazy PDF/chart loading and optimized landing assets. CWV field targets distinct from lab checks. |
| [ADR-0022](ADR-0022-documentation-authority-and-controlled-change.md) | Use L0–L5 authority, scoped stop on active conflict, stable IDs and owner approval for normative/critical changes. Baseline acceptance separate from drafts. |
