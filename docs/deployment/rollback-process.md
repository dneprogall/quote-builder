---
id: SPEC-REL-RB
title: Rollback Process
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Rollback Process

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Decision
Stop deployment on failed mandatory check. Record exact revisions, schema state, impact and evidence. Owner authorizes recovery scope. Frontend rollback to last-known-good artifact only if compatible with current schema; verify compatibility before switching. Prefer forward DB correction; never automatic down migration or restore. Severe loss may require separately authorized restore with potential loss of writes since backup.

## Verification
Confirm target, artifact provenance, schema compatibility, data integrity, RLS and smoke results. Preserve incident evidence. Do not claim recovery until checks pass and owner accepts. See [backup and recovery](backup-and-recovery.md).
