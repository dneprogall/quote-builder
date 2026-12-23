---
id: PLAN-IMPLEMENTATION
title: Implementation sequence
type: procedural
status: Draft
scope: QuoteBuilder P0
---
# Implementation sequence

This guide connects the [milestones](milestones.md) to the [quality gates](../testing/quality-gates.md). It grants no execution permission. Use only the [graph](dependency-graph.md) for hard task edges and the [index](task-index.md) for lifecycle. Apply validation at the earliest affected use, even where the investigation is listed under a later milestone.

## From planning to a first task

1. Present the [baseline checklist](../governance/engineering-baseline.md) and [ADRs](../decisions/README.md) for owner disposition. Record the scope, date and reviewed revision of the decision. Reassess material changes before reliance.
2. After baseline acceptance, verify the owner's separate scope for the [runtime investigation](tasks/M01/TASK-0009.md). Keep research isolated. Document exact candidates and costs before any adoption. Use the [readiness review](m01-readiness.md) to recheck prerequisites, contracts and the intended environment.
3. Before first relying on GitHub controls, verify the actual project repository. The W4 sandbox has a separate identity. Publishing history, changing hosted settings or transferring data needs explicit authority. Review the exact publication set, including historical content and local metadata.
4. Collect Gate B evidence from the approved pins, actual build and failure controls, isolated database CI and protected project workflow. Submit the [foundation review](tasks/M01/TASK-0020.md) to the owner.

## From foundation to release

| Planning area | Evidence boundary |
|---|---|
| M02–M04 shell, identity and clients | Verify public/private separation, component accessibility, approved visual references before relevant screens, secure password changes and local ownership controls. |
| M05–M06 calculations, persistence and editor | Review independent vectors, lossless transport and actual rollback evidence. Check confirmed revisions, conflicts, numbering, ordering and retained edits across the editor and read models. |
| M07–M09 documents, dashboard and demo | Inspect actual localized PDFs, dated rate coverage, independent dashboard results and browser-local parity. Check cross-tab safety before dependent writes. |
| M10 system assessment | Bind Gate C to the actual integration revision, including real contracts, accessibility, performance, security, documentation and owner risk decisions. |
| M11 delivery | Follow the [release process](../deployment/release-process.md) for the exact authorized target and artifact. Check recovery before risky operations. Record smoke, tag and owner decisions. Portfolio acceptance is separate. |

Use the [integration register](integration-register.md) for handoffs, negative cases and mandatory evidence. Before moving to a task whose individual specification is absent, obtain its approved scope, criteria and verification plan. No milestone summary supplies these details.
