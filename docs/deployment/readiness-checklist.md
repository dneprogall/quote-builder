---
id: SPEC-REL-READY
title: Readiness Checklist
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Readiness Checklist

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Gate A / M00
Source reconciliation, canonical specs, ADR/trace, inventory/DAG, AGENTS, initial DoR, applicable eligibility evidence, owner EB acceptance. Downstream validations remain gated before dependent work.

## Gate B / M01
Pinned runtime, frozen lockfile, lint/types/build/unit/architecture, local DB CI, failure detection and Git controls.

## Gate C / M10
All applicable P0, real RLS/contracts, financial goldens, PDF, browser/a11y/performance, security, docs and exact revision CI.

## Gate D / M11
Exact candidate, explicit authorization, backup/migrations as applicable, DB verification, deploy, smoke, record, stable tag and owner acceptance.

All checks currently Not Run unless separately evidenced. Missing/failed/blocked/inconclusive mandatory checks fail closed. Historical FIR/VG/CG identities remain unverified under [CR-0017](../governance/CR-0017.md). Unresolved gate coverage still blocks readiness. See [quality gates](../testing/quality-gates.md).
