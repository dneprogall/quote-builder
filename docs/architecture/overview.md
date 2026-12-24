---
id: SPEC-ARC-OVERVIEW
title: Architecture Overview
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Architecture Overview

Baseline: EB-001 pending. Working canonical wording based on approved consolidation register, W2-B01 and available Stage 03–13 decision context. Not execution authorization or verified implementation.

## System context
QuoteBuilder is a responsive React/TypeScript static SPA. The public reviewer uses a browser-local demo; an authenticated user uses Supabase Auth and owner-scoped Postgres data. Cloudflare Pages serves static assets; no custom backend, business HTTP endpoints, serverless application functions or paid infrastructure are permitted. Database RPCs are part of the managed BaaS boundary. At most one hosted Supabase project is allowed; local Docker instances support development and verification. Shared portfolio BaaS onboarding requires separate approval (REC-02).

```mermaid
flowchart LR
  U[Browser user] --> SPA[React SPA]
  CF[Cloudflare Pages] --> SPA
  SPA --> C[Mode-aware composition]
  C --> D[Demo repository / local storage]
  C --> P[Production adapters]
  P --> S[Supabase Auth / Postgres / RLS / RPC]
  SPA --> F[Public FX provider]
  SPA --> PDF[Local PDF renderer]
```

The FX provider receives currency/rate requests only, never customer or quote contents. PDF generation stays in the browser. Public landing and demo MUST operate without Supabase configuration or availability. Preview deployments MUST be demo-only. External telemetry is P1.

## Container responsibilities
| Boundary | Responsibility |
|---|---|
| Browser presentation | Accessible DS compositions, routing, form interaction |
| Application | Use cases, ports, orchestration, normalized outcomes |
| Domain | Pure validation, financial calculations and business invariants |
| Infrastructure | SDK calls, persistence, mapping, provider adapters |
| Managed database | Ownership, RLS, constraints, atomic persistence and concurrency |

The frontend financial engine is authoritative for arithmetic; database structural checks are not independent financial verification. This residual trust risk MUST remain documented. UI, saved totals and PDF share financial rules; document output uses saved quote and live client/business details.

## Delivery and evidence
M01 establishes tooling and boundaries; M02 mode composition and shared UI; M03–09 vertical slices; M10 system verification; M11 release. This overview does not authorize execution. Provider eligibility, exact versions and performance remain unverified. See [product scope](../product/product-scope.md), [application architecture](application-architecture.md), [configuration](configuration.md) and [dependency compatibility](dependency-compatibility.md).
