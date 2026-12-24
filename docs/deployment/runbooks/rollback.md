---
id: SPEC-OPS-ROLLBACK
title: Rollback Runbook
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Rollback Runbook

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Trigger and actions
Confirm schema compatibility and owner authorization; restore last-known-good frontend only if compatible. Verify smoke. No automatic DB rollback.

## Evidence and exit
Record target, revision, authorization, commands, results, limitations and owner decision. Exact commands require validated tooling and environment; do not guess. See [operations](../operations.md).
