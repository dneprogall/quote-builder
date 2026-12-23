---
id: SPEC-ARC-CONFIG
title: Runtime Configuration
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Runtime Configuration

Baseline: EB-001 pending. Working canonical wording based on approved consolidation register, W2-B01 and available Stage 03–13 decision context. Not execution authorization or verified implementation.

## Runtime composition
Validate environment configuration at the boundary before constructing adapters. Public landing/demo must start without production Supabase configuration. Private runtime requires valid approved public client configuration; fail closed if missing or invalid. Never silently switch a failed production operation to demo or hosted fallback for local tests.

| Runtime | Data target | Constraint |
|---|---|---|
| Local development | Explicit local Supabase or isolated demo | Synthetic data; no implicit hosted target |
| Local/CI integration | Explicit isolated local Supabase | Fail closed before destructive operations |
| Preview | Demo localStorage only | No production keys/auth path; noindex is not security |
| Production public/demo | Static SPA and demo repository | No dependency on production Auth availability |
| Production private | Authorized single hosted Supabase | RLS and owner-scoped access |

## Configuration and secrets
Provide .env.example with safe placeholders and documentation. Browser build variables are public; only approved Supabase URL/public client key may enter the production client bundle. Never include service-role credentials, database passwords, deployment tokens or private environment values. Do not assume Vite prefixes make values secret. Preview build must exclude production backend configuration. Validate actual bundle and runtime behavior. Exact variable names, CI secrets and environment file conventions are pending foundation/deployment documentation; no live values are supplied here.

## Safety and ownership
Before reset/migration/test operations confirm target, credentials, authorization, sensitivity and impact; unknown target blocks execution. Hosted access and production deployment require explicit authorization. No paid resources, custom backend, external telemetry P0 or extra hosted Supabase project. Public FX cache contains no private records. Runtime composition and config validation are owned here; provider setup, CI secret storage, deployment commands and operational recovery belong to deployment documentation.

## Verification
Test missing/invalid configuration, public/demo independence, production private fail-closed behavior, preview isolation, local target guard and absence of secret leakage. VAL-001/002/003/007/008 and relevant spikes remain pending; no actual environment has been configured or tested. See [overview](overview.md) and [dependency compatibility](dependency-compatibility.md).
