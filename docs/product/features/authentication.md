---
id: SPEC-AUT
title: Authentication
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Authentication

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Email/password signup, signin, signout, session restoration and protected routes MUST work. Signup MUST explain the absence of email ownership verification and recovery in P0 and warn against critical data. Secure password change MUST be validated under VAL-006 before adoption. Session expiry, invalid credentials, loading and retry states MUST be handled. Logout/account switch MUST clear private runtime state. Safe returnTo only; no open redirect. Email verification/recovery and change email are P1.
