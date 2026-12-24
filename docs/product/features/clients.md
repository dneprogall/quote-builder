---
id: SPEC-CLT
title: Clients
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Clients

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Owner-scoped CRUD MUST support name (required, max 100), email (required, max 254, [contact format](../../governance/CR-0010.md) on create, inline create and edit), optional company (150), phone (40), address (500), UUID, timestamps and version. Duplicate names are allowed. Search name, company or email for a literal case-insensitive substring in one field under [CR-0021](../../governance/CR-0021.md) with 300 ms debounce; sort by name/company/created date with name ascending by default. Follow [CR-0023](../../governance/CR-0023.md) for case-insensitive text ordering, with absent companies last in both directions when sorting by company. Show 20 per page and restore [list URL state](../../governance/CR-0008.md) subject to [tab-local search recovery](../../governance/CR-0015.md). Create/edit modal becomes fullscreen on mobile. Details MUST show related quotes; inline creation from quote editor MUST select the new client without saving the quote. Referenced clients MUST NOT be deleted. Confirm deletion against the displayed revision. Preserve input on conflict and require fresh confirmation under [CR-0012](../../governance/CR-0012.md).
