---
id: SPEC-INF-ENV
title: Environment Configuration
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Environment Configuration

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Environment matrix
| Environment | Backend | Data |
|---|---|---|
| Local dev/test | Explicit local Supabase or demo | Synthetic |
| CI | Ephemeral local Supabase | Synthetic |
| Preview | Demo only | Synthetic localStorage |
| Production | Single authorized hosted Supabase for private app | User-owned |

Public/demo works without backend configuration. Private mode fails closed if configuration invalid. No hosted fallback for local tests. Provide .env.example with placeholders; browser build config public. Deployment token and DB credentials scoped to authorized jobs only. Never expose service role. Before migration/reset/restore confirm target, authorization, sensitivity, impact and backup. Unknown target blocks. Exact names and provider commands pending validation. See [runtime configuration](../architecture/configuration.md).
