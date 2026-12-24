---
id: ADR-0011
title: Shared document model and client PDF
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0011 — Shared document model and client PDF

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Privacy and parity; font, pagination and renderer behavior need validation.

## Decision
Shared provider-neutral saved document model for preview and PDF; lazy client renderer candidate @react-pdf/renderer; dirty Save & Export awaits save.

## Alternatives
External renderer; separate preview calculations; export unsaved data. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Privacy and parity; font, pagination and renderer behavior need validation. No technical validation is claimed.

## Verification requirements
SPK-10; actual Cyrillic multipage PDF and save failure tests. Result: Not Run.

## Reconsideration triggers
Renderer cannot meet output contract. Follow change control; do not silently substitute.

## Related specifications
- [integrations/pdf-exporter.md](../integrations/pdf-exporter.md)
