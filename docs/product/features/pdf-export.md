---
id: SPEC-PDF
title: PDF Export
type: specification
status: Draft
scope: QuoteBuilder P0
---
# PDF Export

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Saved quote preview and PDF MUST share a provider-neutral document model using saved quote and live client/business details. Require business name and [valid business email](../../governance/CR-0010.md) for export. Missing or malformed saved business email must not block ordinary quote saves or preview. A4 light output, selectable Cyrillic, EN/RU document locale, multipage layout and repeated headers; every demo page MUST carry disclaimer. Include business/client, dates, quote number, items, totals, currency and optional notes; no status/payment/logo/FX. Save & Export MUST validate and await save when dirty, skip save when clean, export saved revision only, stop on failed save; PDF failure MUST NOT undo successful save. Suggest Quote-QT-0001.pdf for QT-0001 and Demo-Quote-QT-0001.pdf in demo in both locales. Derive the filename from the confirmed number under [CR-0020](../../governance/CR-0020.md) without changing document text. No separate print feature (REC-04). VAL-010 is release metadata, not PDF validation; SPK-10 governs renderer validation.
