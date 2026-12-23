---
id: SPEC-ARC-STATE
title: State Management
type: specification
status: Draft
scope: QuoteBuilder P0
---
# State Management

Baseline: EB-001 pending. Working canonical wording based on approved consolidation register, W2-B01 and available Stage 03–13 decision context. Not execution authorization or verified implementation.

## Ownership
| State | Authoritative owner |
|---|---|
| Persisted entities, lists, aggregates | TanStack Query over selected repository |
| Editor and other form drafts | React Hook Form |
| Search reference, filters, sort, pagination | Canonical URL parameters. Resolve the search reference only in tab memory scoped to mode, account and list under [CR-0015](../governance/CR-0015.md). |
| Totals and validation-derived values | Pure domain functions over current inputs |
| Transient component interaction | Local React state; Zustand only for justified shared UI state |
| Session | Auth adapter and runtime session lifecycle |
| Theme/language | Shared browser-local public choices for landing, authentication and demo. Private mode uses the active profile under [CR-0018](../governance/CR-0018.md). |
| Demo records | Versioned isolated localStorage repository |
| Public FX rates | Public cache with [24-hour freshness](../governance/CR-0016.md) from validated retrieval per directed pair, separate effective date and last-success fallback |

Do not duplicate query data in Zustand or persist private Query caches. Derived totals MUST NOT become an independent mutable source of truth. Scope public choices to the same browser profile and origin without account IDs. Default to English and light when no valid choice exists. Private entry and session restoration use the authenticated profile. Never import public choices or display a previous account’s settings while loading another. Ignore late results for inactive accounts. Logout and expiry restore public choices. Entering demo from a private session uses only public choices.

## Runtime isolation
Production and demo MUST use isolated QueryClient instances and repository composition. Logout/account switch cancels relevant requests, clears private caches and drafts, and prevents late responses from restoring previous-account data. After a successful demo reset invalidate only demo queries and demo search references across tabs. Refresh clean views and discard the initiating demo draft. Ignore late results from the previous dataset. Keep obsolete drafts in other tabs read-only in memory under [CR-0025](../governance/CR-0025.md). Preserve theme, language, FX and production data. Session restoration must resolve before protected data loads.

## Queries and mutations
Use stable query identities containing relevant list parameters and ownership/runtime context. Cancel or ignore obsolete requests; debounce client search 300 ms; restore list state from the URL subject to search reference availability. Never persist search lookups or use a hosted lookup service. Clear private lookups on logout, expiry and account change. Clear demo lookups on demo reset. Bounded retries apply only to eligible transient reads, not authorization/validation failures. Non-idempotent writes MUST NOT be automatically retried. Pessimistic persistence is the default; show pending state and normalized failures.

| Successful mutation | Affected read models |
|---|---|
| Client create/update/delete | Client lists/details; related quote views and document model where affected |
| Quote create/update/duplicate/delete/status | Quote lists/details, related client quotes, dashboard aggregates/recent |
| Profile update | Profile/settings, defaults for future quotes, live document details, profile-currency dashboard |
| Demo reset | Demo entity lists/details and aggregates |
| Logout/account switch | Entire previous private runtime |

Invalidate affected queries only after confirmed persistence; no fake success. Exact key names and invalidation implementation remain task-local decisions subject to contract review.

## Editor concurrency
Use expectedVersion optimistic concurrency at repository boundary. Save an immutable submitted snapshot; a successful response MUST NOT overwrite edits made while saving. On conflict or failure preserve draft and dirty state; no blind retry or silent overwrite. Save & Export locks the relevant workflow, validates dirty data, awaits confirmed save and exports the saved revision; clean state skips save. Failed export does not undo a successful save. See [quotes](../product/features/quotes.md) and [PDF](../product/features/pdf-export.md).
