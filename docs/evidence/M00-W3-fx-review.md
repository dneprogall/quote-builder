---
id: EVID-M00-W3-FX-20261218
title: Exchange rate boundaries and ADR applicability review
type: evidence
status: Draft
scope: M00 / W3 / FX projections, verification and historical checks
---
# Exchange rate boundaries and ADR applicability review

The owner accepted [CR-0016](../governance/CR-0016.md) on 2026-12-18. [FX-022 through FX-038](../governance/requirements-traceability.md) refine FX-009 through FX-014, ARC-101, DSH-017 and DSH-018. ADR-0010 remains a proposed architectural record. No provider selection or experiment follows from this decision.

## Boundary examples for future verification

Assume a validated rate effective Friday 2026-12-18, retrieved at 18:00 UTC that day. The provider date and elapsed cache age have different roles.

| Next use in UTC | Elapsed seconds | Expected behavior |
|---|---:|---|
| 2026-12-19 17:59:59 | 86399 | Fresh. A cache hit leaves the original timestamp unchanged. |
| 2026-12-19 18:00:00 | 86400 | Refresh on demand. A validated Friday rate may renew freshness while retaining Friday as its effective date. |
| 2026-12-19 18:00:01 | 86401 | Without intervening success, refresh on demand. Failure keeps the valid Friday fallback visibly stale. |

For a USD dashboard with EUR 10 at 1.20 effective Friday and GBP 5 at 1.40 effective Thursday, the exact result is USD 19.00. A stale GBP rate marks the entire result stale and the oldest date is Thursday. If EUR is unavailable the same result is unavailable even with valid GBP fallback. A USD-only month remains available. Counts do not depend on FX. These are synthetic scenarios for review, with no protected fixture changes.

## ADR applicability

Reviewed the [122 archived proposals](M00-W3-source-corrections/ADR-APPLICABILITY-PROPOSALS.md) against the [decision records](../decisions/README.md) and current obligations. The matrix retains 94 suggested links, assigns 15 different primary links and records 13 without a direct ADR. Another 86 rows had pending applicability outside the proposal list. The 208 reviewed entries now have specific checks or a historical or metadata disposition. An ADR reference identifies architectural context and conveys no approval.

| Examples | Review rationale |
|---|---|
| ARC-018, ARC-024, ARC-027 | Adapter boundaries fall under ADR-0001, provider payloads under ADR-0010 and frontend financial trust under ADR-0006. |
| ARC-065, ARC-073 | Mode isolation uses ADR-0007. Demo reset uses ADR-0008. |
| TST-015, TST-016, TST-019 | ADR-0014 covers independent derivation. ADR-0015 protects approved expectations from unilateral changes. |
| UX-019, UX-021, UX-022, UX-024 | The specifications supply the reference approval, content and provenance rules. Shared component architecture alone does not define them. |
| INF-005, INF-007, INF-010 through INF-012, INF-016 | The same evidence wording applies to distinct runbooks. Keep their targets and review outcomes separate. |
| DOC-014 through DOC-020 | These IDs retain historical W2 scope statements. They do not establish results for the current tree. |

W3-OI-02 and W3-OI-03 remain open. The matrix still includes compound parents and generic checks. The count of unique IDs is not a count of verified atomic requirements.

## Historical verification references

[TST-001 and manual verification](../testing/manual-verification.md) L30 and L33 request historical PDF and production smoke mappings. [Release process](../deployment/release-process.md) L27 corroborates the smoke scope. [Quality gates](../testing/quality-gates.md) L23 and [register](../governance/consolidation-register.md) L440 retain earlier gate families. [CR-0013](../governance/CR-0013.md) covers AM, TH and ER only. The repository search found references to the ranges but no authoritative individual mapping. The [pending decision](../governance/CR-0017.md) addresses attribution only.

| Current source | Trace and remaining obligation |
|---|---|
| PDF inspection | PDF-001 through PDF-027 plus TASK-0145. Inspect actual text and visual layout, both languages, multipage output, eligibility, saved revision and failure behavior. Keep historical P01–P10 identities unverified. |
| Production smoke | TST-001 through TST-003 and REL-021 through REL-024. Retain explicit authorization, synthetic demo-first checks, private workflow, headers, routing, logout, metadata and revision-bound evidence. No PST number assigned by order. |
| Gates | TST-049 through TST-058, CI-022 through CI-026 and REL-010 through REL-020 cover current checks. Reconcile any unmatched VG, FIR or CG obligation independently before claiming completeness. |

## Evidence

Documentation review on macOS arm64, 2026-12-18, branch `master`, HEAD `918365067824cda2099e3a79430ed7edfa512cd3` with earlier local W3 changes. Input matrix SHA-256 was `1baafe3ca2208cfa423ce3e0063993b19552492e738d971313c97c65d2f13284`. Inspected local Git status and searched tracked Markdown at HEAD for historical verification labels. The finding is limited to the available files. No runtime RED, CI, browser, database, provider check or production operation. No baseline acceptance or task status change.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks confirmed 1,068 unique IDs and valid source locations, local links across 62 changed documents, 17 FX locators, the 122 proposal dispositions, unchanged original IDs, sources, sections, obligations and status fields across 1,051 previous entries, and preserved source archives. Independent datetime and decimal checks reproduced the three elapsed times and USD 19.00. The matrix still contains 85 entries labeled case design pending, in addition to other reusable verification descriptions requiring review.
