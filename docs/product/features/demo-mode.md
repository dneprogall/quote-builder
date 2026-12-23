---
id: SPEC-DEM
title: Demo Mode
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Demo Mode

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Demo MUST use shared domain/UI and repository contracts, isolated versioned localStorage, no production Supabase dependency or writes. Seed fictional one account/business, eight clients, 24 quotes, 1–8 items, USD/EUR/GBP, relative dates. Permanent demo indicator; explain browser-local persistence, reset and possible storage loss (REC-05). Require explicit reset confirmation under [CR-0025](../../governance/CR-0025.md). Disclose replacement of local demo changes, loss of the initiating draft on success and read-only access to obsolete drafts in other tabs until discarded or closed. Reset preserves [public theme and language](../../governance/CR-0018.md), FX and production data. Handle corruption/quota failures; no local migration requirement. Concurrent writes subject to Web Locks validation SPK-11. Public preview demo-only.
