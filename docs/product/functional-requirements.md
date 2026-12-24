---
id: SPEC-PRD-FR
title: Functional Requirements
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Functional Requirements

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Feature specifications own detailed behavior. The following index is not a duplicate normative requirement inventory. See the [W3 matrix](../governance/requirements-traceability.md) for requirement IDs and source locators. W5 task allocation remains pending.

| Area | Specification | Milestone |
|---|---|---|
| Landing | [SPEC-NAV](features/landing.md) | M09 |
| Authentication | [SPEC-AUT](features/authentication.md) | M03 |
| Clients | [SPEC-CLT](features/clients.md) | M04–06 |
| Quotes | [SPEC-QTE](features/quotes.md) | M05–06 |
| Dashboard | [SPEC-DSH](features/dashboard.md) | M08 |
| PDF Export | [SPEC-PDF](features/pdf-export.md) | M07 |
| Exchange Rates | [SPEC-FX](features/exchange-rates.md) | M08 |
| Profile and Settings | [SPEC-PRF](features/profile-and-settings.md) | M03 |
| Demo Mode | [SPEC-DEM](features/demo-mode.md) | M02–09 |
| Internationalization | [SPEC-I18N](features/internationalization.md) | M02–10 |

All applicable mutations MUST expose success/error toast notifications, inline validation, loading, empty, error/retry states and destructive confirmations (REC-03). Authenticated behavior MUST be real, not stubbed.
