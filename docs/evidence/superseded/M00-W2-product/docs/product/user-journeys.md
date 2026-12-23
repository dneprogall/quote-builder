---
id: SPEC-PRD-UJ
title: User Journeys
type: specification
status: Draft
scope: QuoteBuilder P0
---
# User Journeys

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

The following journey groups summarize approved behavior; exact J01–20/UJ01–20 mapping remains pending historical audit.

| Journey | Expected outcome |
|---|---|
| Public reviewer | Landing → Try Demo → create client/quote → preview/PDF → reset safely |
| New account | Signup warning → signup → authenticated session → profile/settings |
| Returning user | Sign in → restore session → dashboard → sign out with cleanup |
| Client management | Search/filter navigation → create/edit/detail → delete if unreferenced |
| Quote creation | Select or create client → items/reorder → discounts/tax → save → details |
| Quote editing | Edit → validate → save or preserve input on conflict → dirty guard |
| Quote management | List URL state → detail → status/duplicate/delete |
| Export | Saved preview → eligible business details → Save & Export → actual PDF |
| Dashboard | Period → counts/charts/recent → approximate FX or clear unavailable state |
| Preferences | Theme/language switch → persistence → account isolation |

Each journey MUST cover applicable failure and recovery paths; detailed acceptance criteria remain task-level work.
