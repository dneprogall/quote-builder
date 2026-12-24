---
id: SPEC-OPS-DEPLOYMENT
title: Deployment Runbook
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Deployment Runbook

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Trigger and actions
Confirm exact main revision, authorization, target and applicable gates. Build, verify backup/migrations, deploy, smoke, record. Stop on failure.

## Evidence and exit
Record target, revision, authorization, commands, results, limitations and owner decision. Exact commands require validated tooling and environment; do not guess. See [operations](../operations.md).
