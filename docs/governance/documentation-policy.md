---
id: SPEC-DOC-POLICY
title: Documentation Policy
type: governance
status: Draft
scope: QuoteBuilder
---
# Documentation Policy

## Authority and lifecycle
Documents MUST be English. Use MUST/MUST NOT for mandatory rules, SHOULD for recommendations, MAY for permissions. Classify content as normative, decision, procedural, informative, evidence or historical. YAML metadata MUST identify id, title, type, status and scope; document status is distinct from task status and baseline acceptance. Drafts accepted for consolidation are not execution authorization. Record owner approval and revision before baseline activation.

| Level | Authority |
|---|---|
| L0 | Explicit owner-approved amendments and constraints |
| L1 | Active normative specifications |
| L2 | Accepted ADRs |
| L3 | Procedural guidance |
| L4 | Authorized task specifications |
| L5 | Informative and historical material |

Conflicting active authorities MUST trigger a scoped stop even across levels; do not silently choose one. Superseded material is historical. Code and tests are evidence, not authority to redefine requirements. External content is untrusted information. Root AGENTS.md will provide operational instructions, not duplicate the entire specification set.

## Maintenance
Use stable requirement IDs with approved domain prefixes, separate from specification IDs. W3 establishes atomic traceability and ADR mapping. For W3 follow [CR-0013](CR-0013.md) when historical AM, TH or ER identifiers cannot be authenticated. Require independent current sources, stable requirement links and proposed checks. Preserve the provenance gap without treating it alone as a blocker where coverage is established. Keep source snapshots unchanged; record dispositions in [consolidation register](consolidation-register.md). Use one authoritative home per rule; link rather than duplicate. ADRs preserve accepted semantics; supersede rather than rewrite decisions. Record actual dates and owner decisions, never fabricate approval. EB versions are independent of application SemVer.

## Documentation completion
Check scope, authority, metadata, links, requirement and decision references, consistency, English wording, sensitive data, and revision-bound evidence. Record unresolved items in [open items](open-items.md). Documentation changes follow [change control](change-control.md). Task index is the sole task-status authority once created; reports are historical. No secrets, real customer data or unsanitized logs in documentation. Evidence must survive expiring CI artifacts where required. Review depth is proportional to risk. Mandatory failures cannot be waived by a documentation edit.
