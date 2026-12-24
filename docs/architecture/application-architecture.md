---
id: SPEC-ARC-APP
title: Application Architecture
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Application Architecture

Baseline: EB-001 pending. Working canonical wording based on approved consolidation register, W2-B01 and available Stage 03–13 decision context. Not execution authorization or verified implementation.

## Organization
Use feature-first modules with lightweight clean boundaries. The following is a responsibility map, not a mandate to scaffold empty directories.

```text
src/
  app/             # composition, router, providers, runtime bootstrap
  features/        # auth, profile, settings, clients, quotes, dashboard, demo
  shared/          # ui, lib, i18n, config and genuinely shared contracts
  infrastructure/  # Supabase, demo persistence, external provider adapters
```

Feature internals separate domain, application and presentation responsibilities where needed. Do not force identical subfolders or abstractions on simple features. Keep feature-specific compositions local until genuine reuse warrants promotion.

## Dependency rules
| Consumer | Permitted dependency direction |
|---|---|
| Domain | Pure domain and suitable pure shared utilities; no React, SDK, browser storage or IO |
| Application | Domain, application ports and suitable shared contracts; no concrete provider SDK |
| Presentation | Application public interfaces, hooks, shared UI and presentation utilities; no direct SDK or persistence access |
| Infrastructure | Application ports, domain types and boundary mapping; no feature presentation |
| App composition | Concrete adapters and public feature entry points; wires dependencies explicitly |
| Shared | Lower-level shared modules; no feature or app imports |

Cross-feature dependencies MUST use public entry points, not internal deep imports. Avoid cycles. Shared contracts MUST NOT become a dumping ground for feature logic. No DI container or generic CRUD framework. Use explicit composition and interfaces for production/demo substitution. Domain types MUST NOT depend on generated Supabase types; map and validate at the infrastructure boundary. TypeScript strict is mandatory; unsafe assertions or any MUST NOT hide boundary errors.

## Execution paths
Read: route/UI → application query/use case → port → selected adapter → validated mapped result → Query cache → UI. Write: validated form snapshot → application use case → domain calculation → port → atomic adapter operation → normalized outcome → cache invalidation and UI feedback. Demo and production implement shared behavioral contracts, with provider-specific verification for persistence and concurrency.

## UI boundary
All visible controls and visual primitives MUST use shared design-system components and tokens. Third-party headless widgets stay inside wrappers; chart and PDF engines stay behind dedicated components/adapters. No page-local visual primitives or arbitrary styling. Container components orchestrate state; presentational components consume explicit props and emit events. Reusable hooks encapsulate interaction logic without moving domain calculations into React.

## Enforcement
M01 MUST establish executable import-boundary checks with positive and negative fixtures. Review actual diffs for cross-feature deep imports, SDK leakage, cycles, duplicate primitives and unauthorized dependency changes. Exact lint tooling and alias configuration are validated during foundation work, not invented here. See [state ownership](state-management.md) and [overview](overview.md).
