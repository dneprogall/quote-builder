---
id: SPEC-SEC-TH
title: Threat Model
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Threat Model

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Method
STRIDE across browser, auth, persistence, CI, hosting, FX and PDF boundaries. The following working inventory is not a verified reconstruction of historical TH01–18 identifiers; under [CR-0013](../governance/CR-0013.md), cite each current threat by name and source location without assigning a historical ID by position.

| Threat | Mitigation / verification |
|---|---|
| Spoofed identity | Auth JWT, server identity, real local tests |
| Cross-owner reads | RLS, known-ID A/B tests |
| Cross-owner writes | RLS/grants, RPC checks |
| Cross-owner client reference | Composite FK |
| Direct aggregate mutation | Restrict grants, atomic RPC |
| Lost update | Expected version, concurrency tests |
| Partial save | Transaction rollback tests |
| Tampered financial totals | Structural checks; frontend trust residual |
| XSS | Safe rendering, CSP, input validation |
| Open redirect | Safe returnTo validation |
| Session/cache leakage | Mode/account isolation and cleanup |
| Credential leakage | Least privilege, scanning, sanitized evidence |
| Malicious PR | No secrets or privileged execution |
| Supply-chain compromise | Frozen lockfile, pinned actions, review |
| Preview exposure | Demo-only, no production config |
| FX failure or malformed data | Validate, cache fallback, no partial total |
| PDF resource exhaustion | Bounded items, artifact/performance checks |
| Data loss / free-tier outage | Local encrypted backups, recovery runbooks |

Residual risks: unverified email ownership, no password recovery, frontend financial trust, free-tier availability and no guaranteed RPO/RTO. Owner accepts residual risks explicitly; no mandatory security violation may be accepted as ordinary debt. See [risk register](../deployment/risk-register.md).
