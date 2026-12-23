---
id: SPEC-INF-OPS
title: Operations
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Operations

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Routine
Manual weekly usage/security review, monthly dependency review, quarterly provider terms review. Record actual quota evidence and remaining headroom; no paid upgrades. Sanitized logger, no external telemetry P0. Track incidents and risks in governance; do not expose private data in logs.

| Severity | Example |
|---|---|
| SEV1 | Exposure, corruption, financial integrity |
| SEV2 | Auth or core workflow failure |
| SEV3 | FX or isolated feature failure |
| SEV4 | Cosmetic defect |

Stop affected work for critical security/data/finance issues, preserve evidence, notify owner, assess scope and authorize recovery. Independent safe work only within existing authorization. Review recovery checks and residual risks before closure. No guaranteed availability or recovery SLA.
