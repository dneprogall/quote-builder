---
id: SPEC-PRF
title: Profile and Settings
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Profile and Settings

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Account email readonly; display name max 100; business name max 150, email max 254, phone max 40, address max 500. Default currency USD, default tax 0. Profile updates MUST use owner isolation and version conflict handling. Allow blank business email on save. Reject malformed nonempty [contact email](../../governance/CR-0010.md) inline and preserve the draft. Incomplete business details block PDF only. Persist EN/RU and light/dark per account under [CR-0018](../../governance/CR-0018.md). Initialize new accounts in English and light regardless of public choices. Use versioned profile saves, preserve newer edits and report failed writes without claiming persistence. Never copy private choices into public preferences. No system theme or automatic locale detection.
