---
id: SPEC-INT-PDF
title: PDF Exporter
type: specification
status: Draft
scope: QuoteBuilder P0
---
# PDF Exporter

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Document boundary
Candidate @react-pdf/renderer, lazy loaded, subject to SPK-10. Renderer consumes provider-neutral document model shared with HTML preview; no direct database access or independent finance calculation. Use confirmed saved quote, live client/business details and independent EN/RU document language. Check business name and [business email format](../governance/CR-0010.md) against live business details for export eligibility only.

## Output contract
A4 light, selectable Cyrillic, multipage with repeated headers; demo disclaimer on every page. Preserve the saved calendar dates in preview and PDF across device time zones under [CR-0022](../governance/CR-0022.md). Include business/client, quote number, dates, ordered items, totals, currency and optional notes. No status/payment/logo/FX. Suggest `Quote-<part>.pdf` or `Demo-Quote-<part>.pdf` in demo using the confirmed saved number regardless of locale. For the filename only, replace each run of forbidden characters and controls under [CR-0020](../governance/CR-0020.md) with one underscore, then strip outer whitespace and dots. Use `unnumbered` if no original character besides whitespace or dots survives. Preserve other characters and add no customer data, timestamp or private identifier. Leave duplicate download handling to the browser. No separate print feature. Font licensing, embedding, layout and browser compatibility require validation; do not assume candidate support.

## Orchestration
Dirty Save & Export validates immutable snapshot and awaits confirmed save; clean skips save. Export saved revision only, lock relevant workflow and preserve newer edits. Failed save prevents export; failed rendering does not undo successful persistence. Normalize failure and allow explicit export retry without unnecessary save. No private document sent to external rendering service.

## Verification
Actual generated PDF inspection, selectable EN/RU text, Cyrillic, long content, 50 items, repeated headers, every-page demo disclaimer, preview parity, filename and failure paths. Performance targets standard PDF ≤3s, 50 items ≤10s subject to reference methodology VAL-012. See [PDF feature](../product/features/pdf-export.md) and [use cases](../domain/application-use-cases.md).
