---
id: SPEC-ARC-ERRORS
title: Error Handling
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Error Handling

Baseline: EB-001 pending. Working canonical wording based on approved consolidation register, W2-B01 and available Stage 03–13 decision context. Not execution authorization or verified implementation.

## Normalization
Adapters map provider-specific failures to application-level outcomes; raw SDK errors MUST NOT escape into UI or expose sensitive data. The following categories describe behavior, not a frozen TypeScript enum.

| Category | Expected response |
|---|---|
| Validation | Inline localized field errors; retain input |
| Invalid credentials | Safe localized authentication feedback |
| Unauthorized/session expired | Revalidate session, clear private runtime as required, sign-in path |
| Forbidden / unavailable owned record | Safe denial/not-found behavior without disclosing other owners' data |
| Conflict | Preserve draft, explain stale version; explicit recovery, no silent overwrite |
| Constraint / number collision / referenced client | Explain actionable failure, preserve data, no false success |
| Network / transient provider | Localized retry state for eligible reads; no automatic non-idempotent retry |
| Demo corruption / quota | Explain local failure; safe reset/recovery path, no production fallback |
| FX unavailable | Last-success stale indication or unavailable; no misleading partial total |
| PDF failure | Report export failure without rolling back saved quote |
| Unexpected UI error | Scoped error boundary and recovery; preserve unaffected sections where feasible |

## Presentation and diagnostics
Use design-system loading, empty, error/retry, inline validation, confirmation and toast patterns. A successful mutation toast requires confirmed persistence; error feedback must be localized EN/RU. Dashboard independent failures must not hide unaffected sections. Error boundaries localize rendering failures; asynchronous errors are handled at query/mutation boundaries, not assumed caught by React boundaries.

Log only sanitized diagnostic context; never log tokens, credentials, raw customer records, quote contents or unredacted traces. External error monitoring and analytics are P1. Never suppress errors to pass verification. Exact error codes and mapping contracts belong to application/data/integration specifications; test each applicable mapping and failure behavior. See [configuration](configuration.md).
