---
id: ADR-0020
title: Forward recovery and local backups
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0020 — Forward recovery and local backups

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
No fixed RPO/RTO; restore may lose writes.

## Decision
Prefer forward database correction; frontend rollback only if schema-compatible; manual encrypted local backups before risky migrations; production restore separately authorized.

## Alternatives
Automatic destructive down migration; assumed provider backups. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
No fixed RPO/RTO; restore may lose writes. No technical validation is claimed.

## Verification requirements
VAL-009/SPK-14 isolated restore and compatibility checks. Result: Not Run.

## Reconsideration triggers
Restore failure or unacceptable recovery risk. Follow change control; do not silently substitute.

## Related specifications
- [deployment/rollback-process.md](../deployment/rollback-process.md)
- [deployment/backup-and-recovery.md](../deployment/backup-and-recovery.md)
