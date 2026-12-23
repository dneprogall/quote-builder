---
id: SPEC-ARC-ROUTES
title: Routing and Navigation
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Routing and Navigation

Baseline: EB-001 pending. Working canonical wording based on approved consolidation register, W2-B01 and available Stage 03–13 decision context. Not execution authorization or verified implementation.

## Route families
React Router owns navigation. The owner confirmed the path literals and list behavior in [CR-0008](../governance/CR-0008.md). Earlier Stage 07 wording remains unverified. The decision covers the paths below and does not authorize additional routes.

| Approved route pattern | Access / screen |
|---|---|
| `/` | Public landing |
| `/sign-in`, `/sign-up` | Public authentication; unavailable in demo-only preview |
| `/app`, `/demo` | After applicable guards, replace the mode root with its dashboard path in browser history |
| `/{mode}/dashboard` | Dashboard |
| `/{mode}/clients` | Client list and create/edit modal workflow |
| `/{mode}/clients/:id` | Client details and related quotes |
| `/{mode}/quotes` | Quote list |
| `/{mode}/quotes/new` | New quote editor, distinct from the dynamic quote ID route |
| `/{mode}/quotes/:id` | Quote details |
| `/{mode}/quotes/:id/edit` | Quote editor |
| `/{mode}/quotes/:id/preview` | Saved document preview |
| `/{mode}/settings` | Profile/settings |

`mode` is either app or demo, never arbitrary user input. Recovery/verification routes are deferred P1. Unknown routes show a meaningful not-found state; missing static assets must not be disguised as SPA HTML (VAL-007). Preview must not expose a usable production authentication path (VAL-008).

## Guards and navigation
Resolve auth bootstrap before protected route access. Unauthenticated private access redirects to sign-in with validated internal returnTo; reject external, malformed or unauthorized targets. Session expiry clears private runtime and requires authentication. Guards are UX, not authorization; RLS remains authoritative. Demo routes require no production session. Account transitions and mode changes must preserve isolation.

Create quote success navigates to details; update stays in editor; duplicate opens new details; delete returns to list. Inline client creation selects the new client without saving the quote. Guard dirty editor navigation and browser unload where supported; do not discard drafts silently. Saved preview uses persisted data only.

## URL list state
The URL owns the search reference, filters, sort and page. Validate and canonicalize them. Restore search on Back, Forward and list return only while the reference resolves. Reset to page 1 when search, filters or sorting change. Replace the current history entry for debounced search and safe corrections. Push one entry for each committed filter, sort or page change. Client list uses 20 per page and name/company/email search; quote list supports number/title/current client name search, status/client/currency filters and total sort only for single currency. Use [CR-0021](../governance/CR-0021.md) for matching and treat whitespace-only input as empty before creating a reference. Use the [approved list contract](../governance/CR-0008.md). Both lists use 20 rows per page. Clients default to ascending name and quotes to descending creation time. Use [CR-0023](../governance/CR-0023.md) in either locale. Resolve ties by ascending record ID in both modes and directions before pagination.

Use `q`, `sort`, `dir` (`asc` or `desc`) and positive one-based `page`. Quotes also accept `status`, `clientId` and `currency`. Omit defaults and empty values. Normalize invalid values safely, removing total sort when the single-currency constraint stops holding. Under [CR-0015](../governance/CR-0015.md), omit `q` for empty searches. Otherwise use an opaque random reference scoped to the current tab, mode, account and list. Never place the term, an encoding or predictable hash in navigation URLs. Never treat an incoming reference as search text or authorization. If unresolved, including after reload or opening a copied link in another tab, replace the entry without `q` or `page`, preserve valid filters and sorting and explain that the search must be entered again. Preserve valid pagination for an ordinary URL without `q`.

## Verification
Cover deep links, invalid params, back/forward, protected access, session expiry, safe returnTo, dirty guard, mode isolation, list restoration and missing assets. Focus management and keyboard navigation follow design specifications. See [state management](state-management.md).
