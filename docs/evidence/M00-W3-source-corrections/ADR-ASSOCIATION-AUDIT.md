# ADR association audit

Direct associations only; not a semantic applicability determination.

| ADR | Candidate associations | Decision excerpt |
|---|---:|---|
| ADR-0001 | 19 | Use feature-first modules with pure domain, application ports, presentation and infrastructure boundaries; explicit composition and public feature entry points. |
| ADR-0002 | 11 | React, strict TypeScript, Vite and pnpm are the selected direction; Node 26 LTS preferred with conditional Node 24 fallback. Exact versions remain gated. |
| ADR-0003 | 22 | TanStack Query owns persisted state, React Hook Form owns drafts, URL owns list parameters, pure functions derive totals; Zustand only for justified shared UI state. Confirm writes before success. |
| ADR-0004 | 55 | Use Supabase Auth/Postgres with owner-scoped RLS, grants and ownership constraints; no custom backend or browser service-role key. |
| ADR-0005 | 27 | Save quote aggregate atomically through RPC; enforce expectedVersion, owner-scoped unique numbers and rollback. |
| ADR-0006 | 60 | Use exact decimal arithmetic and currency-specific HALF_UP rounding; frontend domain engine is calculation authority, database enforces structural constraints. NUMERIC persistence and lossless transport required. |
| ADR-0007 | 17 | Share behavioral repository contracts with separate adapters and QueryClients; clear private state on logout/account switch. |
| ADR-0008 | 5 | Use isolated versioned localStorage with synthetic seed and explicit reset; Web Locks is a candidate, fail safely if concurrency cannot be guaranteed. |
| ADR-0009 | 21 | Email/password auth and secure password change P0; verification/recovery/SMTP deferred; warn users before signup. |
| ADR-0010 | 21 | Frankfurter v2 candidate behind provider interface; public 24h cache and last-success fallback; no partial totals or persisted conversions. |
| ADR-0011 | 22 | Shared provider-neutral saved document model for preview and PDF; lazy client renderer candidate @react-pdf/renderer; dirty Save & Export awaits save. |
| ADR-0012 | 16 | Use shared semantic tokens and wrapped primitives, incremental delivery before feature use, light/dark themes. |
| ADR-0013 | 46 | EN/RU localization, WCAG 2.2 AA, responsive layouts and accessible alternatives to drag interactions. |
| ADR-0014 | 14 | Use meaningful test-first verification, independent financial goldens, risk-based coverage and mandatory real local database tests. |
| ADR-0015 | 43 | Prohibit unilateral weakening of approved tests and gates; suspected defects require owner-approved separate correction task and commit. |
| ADR-0016 | 10 | Strict $0; max one hosted Supabase project; Cloudflare Pages Free static SPA and GitHub Free public repo; local Docker permitted. |
| ADR-0017 | 21 | Local isolated test database; preview demo-only without hosted private backend; fail closed on unknown targets. |
| ADR-0018 | 39 | GitHub Flow protected main, owner review, merge commits, pinned actions, least privilege and fail-closed aggregate gate. |
| ADR-0019 | 17 | Owner authorizes exact main revision; build, applicable backup, migration, DB verification, frontend deployment, smoke, record and stable tag. |
| ADR-0020 | 25 | Prefer forward database correction; frontend rollback only if schema-compatible; manual encrypted local backups before risky migrations; production restore separately authorized. |
| ADR-0021 | 13 | Apply approved bundle and operation budgets, lazy PDF/chart loading and optimized landing assets; CWV field targets distinct from lab checks. |
| ADR-0022 | 28 | Use L0–L5 authority, scoped stop on active conflict, stable IDs and owner approval for normative/critical changes. Baseline acceptance separate from drafts. |
