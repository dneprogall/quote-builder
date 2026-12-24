---
id: SPEC-SEC
title: Security
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Security

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Trust boundaries
Browser input, records, URLs, external responses and generated documents are untrusted. Validate at boundaries, render text safely, avoid raw HTML and unsafe redirects. RLS and grants, not UI filtering, enforce ownership. Parent ownership protects quote items; composite owner/client FK prevents cross-owner references. Atomic RPC validates identity, ownership, version, item count, raw precision and structural constraints. Frontend computes financial totals; database does not independently recompute them (residual risk).

## Identity and secrets
Use Supabase Auth; secure session lifecycle and cache clearing on logout/account change. No private query persistence. Email verification/recovery/SMTP deferred; warn before signup. Secure password change requires VAL-006. Only public client URL/key in browser; service role, DB passwords and deployment tokens never in bundle, logs, reports or fixtures. Least privilege, sanitized synthetic evidence, explicit authorization for external transfer. Keep search terms out of diagnostics, analytics, referrers and evidence under [CR-0015](../governance/CR-0015.md). Review actual data requests and provider logging before real data use. Suspected exposure: stop affected work, notify owner, revoke/rotate through authorized incident response.

## Browser and deployment
HTTPS, restrictive CSP compatible with validated dependencies, frame protection, content-type protection, referrer policy and appropriate permissions policy. Validate actual headers and callbacks; exact values pending. No public sourcemaps. Preview demo-only, no production configuration; noindex is not access control. No service worker P0. See [configuration](configuration.md), [threat model](threat-model.md), [CI](../deployment/ci-cd.md).

## Verification
Real local JWT A/B/anonymous tests for reads/writes/RPC and known IDs; verify grants, cross-owner FK, atomic rollback and session isolation. Secret scanning and dependency review where supported. Critical findings block; High affected findings reviewed; Moderate assessed; Low tracked. Mandatory violations block regardless of severity. No agent bypass or self-approved exception.
