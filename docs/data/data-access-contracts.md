---
id: SPEC-DB-CONTRACTS
title: Data Access Contracts
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Data Access Contracts

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Shared ports
These are behavioral contracts, not frozen TypeScript signatures. Application owns ports; adapters implement them without exposing SDK records. See [use cases](../domain/application-use-cases.md).

| Port | Operations | Success / failure |
|---|---|---|
| Auth | register, sign in/out, restore, change password | confirmed session/outcome; safe auth error |
| Profile | read, update with expectedVersion | owned revision; conflict preserves draft |
| Clients | list, read, create, update, delete, related quotes | owned page/record; constraint/conflict/not-found |
| Quotes | list, read, create, update, duplicate, status, delete | confirmed aggregate/revision; atomic failure |
| Dashboard | counts, charts, recent five and monetary projections over one [UTC creation interval](../governance/CR-0007.md) | independent results with section-local failure and equivalent demo boundaries |
| FX | supported rates | validated public rates or stale/unavailable |
| PDF | render document model | file or export failure |
| Demo reset | explicit confirmation against current storage under [CR-0025](../governance/CR-0025.md) | confirmed isolated seed, stale confirmation requiring review or storage failure |

## Read semantics
Resolve search references before list queries under [CR-0015](../governance/CR-0015.md). Never use the reference as a search term or access grant. Keep owner and mode isolation independent of lookup success. Validate filters and pagination at boundary; clients search name/company/email, page size 20; quote search number/title/current client name, filters status/client/currency; total sort only for one currency. Under [CR-0021](../governance/CR-0021.md) trim the term and omit the search restriction if empty. Match it as one literal substring in any single eligible field, ignoring Latin and Cyrillic case and treating е and ё separately. Preserve punctuation, internal spaces and zeros. Percent and underscore are literal. Missing fields cannot match. Apply search and all filters to authorized rows before pagination in both adapters. Both lists use server-side pages of 20. Order clients by name ascending and quotes by createdAt descending by default. Apply [CR-0023](../governance/CR-0023.md) before slicing either list. Compare names, companies, current linked names and quote numbers without case distinctions in both UI languages. Only in quote numbers compare ASCII digit runs by exact integer value, then by run length. Reverse the primary comparison for descending order while keeping absent companies last in a company sort. Break ties by record ID ascending before pagination in both adapters ([CR-0008](../governance/CR-0008.md)). No unbounded client-side download as substitute for server aggregates. Safe not-found must not reveal other owners.

## Mutation semantics
Only validated immutable snapshots reach write ports. Update uses expectedVersion, success returns confirmed persisted revision. No automatic non-idempotent retry. Unknown commit outcome is distinct from confirmed failure; explicit reconciliation before repeating. Preserve newer edits and invalidate affected caches only after confirmed success. Client deletion, quote deletion and quote status actions require the displayed ID and expectedVersion under [CR-0012](../governance/CR-0012.md). Treat missing and inaccessible records identically as unavailable. Distinguish stale owned records from unknown outcomes. Never report unconfirmed deletion as success. Concrete signatures, version encoding and error names remain open. Production and demo MUST share observable behavior, including conflicts and constraints, except documented provider-specific failures.

## Verification
Shared contract suite runs against both adapters; real DB integration proves RLS and atomicity, not mocks. Test list filters, ownership, version conflicts, FK restriction, ordering, [duplicate semantics](../governance/CR-0003.md), unknown outcome and reset isolation. Freeze exact DTOs and normalized error codes before dependent tests; see [mapping](data-mapping.md).
