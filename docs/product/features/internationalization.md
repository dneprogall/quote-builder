---
id: SPEC-I18N
title: Internationalization
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Internationalization

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

All user-visible UI, accessibility labels and PDF text MUST support English and Russian using i18next JSON resources. Switch without reload; default EN, no automatic detection. Follow [CR-0018](../../governance/CR-0018.md) for public, demo and authenticated preferences. PDF language remains independent of UI locale and PDF output stays light. Currency/date/number formatting MUST respect approved domain precision and locale. Light/dark and both languages MUST be verified in risk-based combinations.
