---
id: ADR-0009
title: Authentication scope and password change
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0009 — Authentication scope and password change

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Fits cost constraint but email ownership and recovery remain residual risks.

## Decision
Email/password auth and secure password change P0; verification/recovery/SMTP deferred; warn users before signup.

## Alternatives
Paid SMTP; weakening credential change; claiming verified email ownership. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Fits cost constraint but email ownership and recovery remain residual risks. No technical validation is claimed.

## Verification requirements
VAL-006/SPK-07; real local auth and session tests. Result: Not Run.

## Reconsideration triggers
Secure password change cannot be validated. Follow change control; do not silently substitute.

## Related specifications
- [integrations/authentication-adapter.md](../integrations/authentication-adapter.md)
