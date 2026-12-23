---
id: EVID-M00-W3-LIST-MATCHING-20261219
title: List matching and operational verification review
type: evidence
status: Draft
scope: M00 / W3 / CR-0021 and requirement-level verification
---
# List matching and operational verification review

The owner approved [CR-0021](../governance/CR-0021.md) on 2026-12-19. The client and quote features, list routing, screen specifications and data access contracts now reference the decision. The [matrix](../governance/requirements-traceability.md) retains prior IDs and separates result membership from the URL reference lifecycle.

| Anchors | Review disposition |
|---|---|
| NAV-041–053 | Compare one trimmed literal term within one field. Empty input omits the lookup under NAV-029. Preserve qualifying internal characters and distinguish е and ё. |
| CLT-020, NAV-054–056 | Match name, company and email independently. Identical names can return multiple authorized client IDs. |
| QTE-045, NAV-057–062 | Use current linked name, number or title. A rename changes the name match. Exclude company-only and email-only matches. Missing optional fields cannot create matches in either list. |
| NAV-063–067, ARC-129 | Compare filtered, ordered results before applying page bounds in each adapter, including a match originally outside page one. Check owner exclusion in rows and counts. |
| CLT-021, QTE-119, ARC-125, NAV-019–040 | Preserve 300 ms debounce, obsolete result suppression, tab-local opaque references, history and safe cleanup. No transport logging exception. |

## Operational verification methods

Revised 155 proposed methods including CLT-020 and QTE-045. The other 153 cover BAK-001–019, CI-001–039, INF-017–024, REL-002–020, AGT-001–043, DOC-001–013 and DOC-021–032. These describe later checks and confer no execution rights.

| Group | Overlap and distinct evidence |
|---|---|
| BAK-001–006 | BAK-007–020 cover individual controls. BAK-006 and BAK-019 express one production prohibition. Scope, manifest, data classification, restored counts and application checks remain separately reviewable within BAK-003–005. |
| CI-001–003 | CI-027–034 cover permissions and trust boundaries. CI-022–026 address aggregate failure propagation. AGT-036–042 govern the human review verdict including blocked and inconclusive evidence. |
| REL-002–009 | REL-017–019 cover forward migration. Recovery additionally needs incident evidence, integrity checks and owner acceptance. A successful deployment smoke alone cannot establish recovery. |
| DOC-005, DOC-007, DOC-008 | DOC-021–028 isolate document language, five metadata keys and two baseline prerequisites. Approval of individual changes never activates the baseline. |
| AGT-024–032 | Keep stop, evidence preservation, approval, isolated correction, trace update, rerun and authorization to resume separate. No protected surface was edited. |

CLT-020 and QTE-045 now cite ADR-0007 for adapter parity. DB-006 and DB-007 use ADR-0001 for mapping boundaries. DB-008 also retains ADR-0006 for financial coercion. DB-011 uses ADR-0007 for consistent date transport across adapters. No ADR decides the clock for the default date. [CR-0022](../governance/CR-0022.md) is pending.

## Local evidence

2026-12-19, Darwin arm64, Python 3.14.3, master at `918365067824cda2099e3a79430ed7edfa512cd3` with prior local W3 changes. Ran `git status -sb`, `git rev-parse HEAD`, `git diff --check` and inline `python3` inspections. Checked relative Markdown file links and trailing whitespace in files from `git ls-files -m -o --exclude-standard docs`. Structural checks passed for 1,196 unique seven-column records, source line bounds, named ADR destinations and the 27 added IDs. After normalizing the six reviewed ADR fields to their prior values, the SHA-256 of newline-joined Python list representations of the first 1,169 rows excluding verification column six matched the pre-edit value `a84f83f3185fa5c437537494299bda5fa8a991008658c1a403757ba3e07ac18f`.

Only the four design document conventions and seven W2 historical entries share identical methods. Distinct wording alone does not establish atomic coverage or ADR relevance. W3-OI-02 and W3-OI-03 remain open for compound obligations and semantic review. Runtime, integration, CI, backup and release checks are Not Run. No commit or baseline approval.
