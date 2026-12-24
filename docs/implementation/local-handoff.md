---
id: PLAN-M00-HANDOFF
title: Local Codex handoff
type: procedural
status: Draft
scope: M00
---
# Local Codex handoff

## Authorization
Planning/document review only. Do not implement features, create hosted resources, change protected tests, deploy, or commit without appropriate authorization. Do not infer EB acceptance from this archive.

## Ordered completion procedure
1. Inspect the repository root and current Git state. Preserve unrelated and untracked files. When importing an archive, extract it separately and compare before copying. Read AGENTS.md and verify paths and authority.
2. Verify package manifest and inspect assembly overrides. Reconcile draft/proposed metadata against actual owner decisions without inventing dates. Preserve historical evidence.
3. Finish W3: review original-source crosswalk, partial/candidate mappings, review queue, duplicate candidates, secondary mappings, AM-11 provenance, REC-08, ADR applicability and requirement-specific verification. Update canonical matrix and open items. Do not treat automated similarity as semantic proof.
4. Finish W4: inspect all VAL/SPK plans; obtain explicit authorization for experiments where needed; verify current free-tier eligibility and applicable early gates. Record actual commands, environment, revision, outcomes and limitations. No hosted fallback or paid resources. Later validations retain earliest applicable gate.
5. Finish W5: review all 160 task candidates, allocate requirements at task level, replace artificial sequential edges with actual hard dependencies, check DAG, complete integration register and validation links. Preserve stable IDs; document changes.
6. Finish W6: verify AGENTS and context paths, run ten dry-run scenarios, record actual outcomes. No fake passes.
7. Finish W7: review TASK-0009–0020 criteria, context, dependencies, verification and readiness. Keep Planned until authorized and ready.
8. Complete EBC checklist, present blockers and evidence to owner. Do not accept EB-001 yourself. Only after explicit acceptance and separate task authorization may implementation begin.

## Reporting
For each workstream record changed files, actual checks and results, unresolved issues, next action and owner decisions needed. A missing mandatory check is Not Run or Blocked, never Passed. Stop only the affected scope; continue independent authorized work.
