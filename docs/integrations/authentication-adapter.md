---
id: SPEC-INT-AUTH
title: Authentication Adapter
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Authentication Adapter

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Lifecycle
Production uses Supabase Auth email/password registration, sign-in/out, session restoration and protected routes. Signup explains lack of email ownership verification and recovery and warns against critical data. No SMTP, verification, recovery or change-email flow in P0. Account email is read-only. Profile initialization must be owner-scoped and safe on repeated restoration; mechanism pending.

Secure password change is gated by VAL-006/SPK-07: demonstrate authenticated credential change with the approved security properties without relying on unavailable email OTP/SMTP. Exact reauthentication mechanism is not approved until validation. Never weaken security to make the flow work.

## Session isolation
Resolve session before private access; expired/invalid sessions fail closed. Logout/account switch clears private QueryClient and runtime state and prevents late responses from restoring private data. Public/demo remains independent. Safe internal returnTo only. Never log passwords, tokens or raw auth responses. Use normalized localized errors; do not claim email ownership.

## Verification
Real local auth lifecycle, invalid credentials, session expiry, protected routes, account switch, logout cleanup, password change validation and no demo/preview auth dependency. See [authentication](../product/features/authentication.md) and [configuration](../architecture/configuration.md).
