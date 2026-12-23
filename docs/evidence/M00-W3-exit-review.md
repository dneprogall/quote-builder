---
id: EVID-M00-W3-EXIT-20261219
title: W3 requirements and decision traceability review
type: evidence
status: Draft
scope: M00 / W3 / documentation handoff for owner review
---
# W3 requirements and decision traceability review

W3 planning and documentation review completed on 2026-12-19. All five [W3 items](../governance/open-items.md) have a documented disposition. Owner acceptance is pending. This review changes no task status and authorizes no technical work. The [matrix](../governance/requirements-traceability.md) is the working trace for W5. Its 1,472 IDs include parents, contextual records and historical evidence. They do not represent 1,472 independent tests or completed obligations.

## Source precedence and scope

| Input | Current disposition |
|---|---|
| [Register](../governance/consolidation-register.md) and [original crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md) | Both original hashes match. The 93 first-source and 200 second-source entries retain order, locators and dispositions. There are 226 reviewed non-rejected rows including six deferrals and 67 exclusions. Follow the [review precedence and corrections](M00-W3-search-review.md) and [15 partial-row dispositions](M00-W3-risk-review.md) over lexical candidates. Deferrals confer no P0 scope. |
| [Queue](M00-W3-source-corrections/REVIEW-QUEUE.md) | Physical lines 5–562 are covered by [dashboard](M00-W3-dashboard-review.md), [architecture](M00-W3-period-review.md), [contracts](M00-W3-navigation-review.md), [design](M00-W3-text-review.md), [testing](M00-W3-contact-review.md) and [remaining sources](M00-W3-decimal-review.md). The six sets contain 160, 104, 99, 45, 46 and 104 entries. Count context, separators and archived reports only as classification work. |
| REC and AM | Use [REC-01–08](M00-W3-decision-review.md) and the [current AM topic review](M00-W3-provenance-review.md). DOC-033–034 reserve task status to the task index. DOC-035–036 record MIT and dneprogall under [CR-0001](../governance/CR-0001.md). The prior AM-11 record remains unavailable. |
| [Secondary inventory](M00-W3-source-corrections/SECONDARY-SPEC-CROSSWALK.md) | The [risk review](M00-W3-risk-review.md) addresses all 19 entries. Risk assessment and exposure tracking remain distinct from owner risk acceptance. Retain the separate transport privacy review in NAV-040. |
| Historical labels | Apply [CR-0013](../governance/CR-0013.md) and [CR-0017](../governance/CR-0017.md). AM, TH, ER and earlier PDF, smoke and gate identifiers remain unverified where original evidence is absent. Use the [current checks and gates](M00-W3-verification-review.md). A substantive gap still blocks its affected gate. |

Earlier reports in the archive describe their own input revisions. Their pending flags and lexical matches remain available for audit. Later owner decisions and the active matrix govern this handoff.

## Reset decision and checks

The owner approved [CR-0025](../governance/CR-0025.md). Changes cover [demo mode](../product/features/demo-mode.md), [interactions](../design/interaction-patterns.md), [state](../architecture/state-management.md), [use cases](../domain/application-use-cases.md), [data contracts](../data/data-access-contracts.md), [adapter](../integrations/demo-adapter.md) and [UJ-001](../product/user-journeys.md).

| Scenario | Required observation |
|---|---|
| DEM-033–037 | Explain scope and draft effects in advance. Cancelling must preserve both saved and unsaved state. |
| DEM-038–042 | A competing commit, reset or storage replacement invalidates the confirmation. Failure leaves the initiating draft available and produces no success indication. |
| DEM-043–048 | On success discard the initiating draft, invalidate demo data and lookups across tabs and reject old writes and responses. Include repeated seed IDs and versions, unsubmitted creations and a suspended tab. Check restored seed, public settings, public FX and private isolation independently under DEM-024–027, PRF-027 and NAV-033. |
| DEM-049–054 | Refresh clean views. In other tabs explain stale drafts and retain input for copying only until explicit discard or tab closure. No save, export, automatic replay or persisted archive. |

The UI lifecycle falls under ADR-0003 and storage isolation under ADR-0008. The protocol is still open. [SPK-11](../implementation/spikes/SPK-11.md) must establish real cross-tab behavior and handling of unsupported environments before dependent demo writes. No reset was executed.

## Atomicity and overlap

Use the narrowest applicable ID when assigning a task. Retain the parent as a route back to the source. The matrix preserves 23 original parent mappings. This pass adds 22 reset rows and 98 child checks from 27 source rows. Their Section column points to the originating requirement. For a multi-case suite, check each applicable case and report failures independently. A parent cannot override a failing child.

| Source groups | Resolution |
|---|---|
| NAV-001, NAV-003, PRD-001 | NAV-090–097, PRD-009, PRD-011–012 and PRD-055–059 separate content, entry actions, image delivery and feedback. Public production auth actions remain subject to ARC-032 and UX-015 preview isolation. |
| DS-002, DS-007, DS-011–013, DS-017, DS-019, UX-021 | DS-035–058 separate public component behavior, documentation, wrappers, style review and theme choices. UX-026–033 separate the two visual compositions. UX-022 is one required evidence record per reference. VAL-011 remains open. |
| ARC-009–010, ARC-018, ARC-022, ARC-031, ARC-035 | ARC-151–164 separate type boundaries, failures, diagnostic exclusions and delivery behavior. SEC-014 covers private persistence. ARC-082–092 retain one allowed and prohibited boundary per layer or environment. |
| ARC-028–029, ARC-034, ARC-037, ARC-043 | [CR-0008](../governance/CR-0008.md) supplies the current route literals despite unavailable earlier wording. NAV-016–040 address list behavior and privacy. PRF-022–042 cover preferences. PRD-019–022 and QTE-015–017 cover immutable saves and newer edits. |
| ARC-061, ARC-065, ARC-067–068, ARC-077 | ARC-165–168 cover validation, calculation, confirmation and invalidation. DB-026, DB-040–041, ARC-080, DB-062–065 and ARC-036 address atomic writes, outcomes, conflicts and derived totals. |
| DB-005–006, DB-009, DB-012, DB-016, DB-019, DB-023–024 | DB-080–086 separate record mapping, scale, bounds and type generation. DB-026–055 and DB-074–079 separate real RPC and privilege checks. Pair SEC-031–037 with real local users. Apply the [numeric review](M00-W3-decimal-review.md) and the [ordering review](M00-W3-ordering-review.md) to both adapters. |
| SEC-001–005, INF-001, INF-006 | SEC-006–021, AUT-019–028 and AGT-015–023 separate boundaries, session cleanup, credentials and bypasses. INF-029–037 separate quota evidence and incident response. A runbook field list describes a single evidence record per operation. |
| TST-012, TST-032–034 | TST-059–077 separate test isolation, expected results, RED, GREEN, refactoring and the Chromium journey. AGT-001–043 and QG-011–017 govern integrity and revision binding. TST-027 and TST-036 apply per exported behavior and applicable path. No exemption for uncovered production behavior. |
| Remaining suites | Follow the [calendar and recovery](M00-W3-calendar-review.md), [list and operational](M00-W3-list-matching-review.md), [filename and accessibility](M00-W3-filename-review.md) and [initial release](M00-W3-initial-release-review.md) reviews. The ten [journeys](../product/user-journeys.md) identify recovery cases. Preserve the independent financial fixtures and separate real integration, browser and artifact checks. |

The four [original normalized overlaps](M00-W3-source-corrections/DUPLICATE-CANDIDATES.md) retain the [decision review](M00-W3-decision-review.md) dispositions. BAK-006 and BAK-019 share one prohibition. Six INF runbooks require separate records. Eight design preambles and TST-007 are context only. I18N-006 and PRF-020 address different initialization boundaries. A fifth overlap, PRD-059 and QTE-004, links a general confirmation rule to the quote case. A single quote cancellation can support both, while other destructive flows need their own observations.

## Decision and verification review

All 22 proposed ADRs are referenced. The [ADR review](M00-W3-fx-review.md) reconciled 122 historical proposals and 86 other pending entries. This pass refined 54 associations, distinguishing architecture and design-system boundaries, state and cache ownership, financial precision, credentials, CI authority and direct product decisions. Where no direct ADR applies, the source remains authoritative. An association does not accept an ADR.

Twenty methods were clarified, including accessibility observations, P0 archive exclusion, infrastructure eligibility and portfolio scope. Review-pending rows now describe proposed checks awaiting execution or document context. Seven superseded report IDs remain reserved. The original source, ID, section and obligation columns for all 1,352 incoming rows are unchanged. Status here never advances the [task index](../implementation/task-index.md).

## Evidence and handoff

Planning and documentation on 2026-12-19, Darwin arm64, Python 3.14.3, master at `918365067824cda2099e3a79430ed7edfa512cd3` plus local W3 changes. No commit. Used `git status -sb`, `git rev-parse HEAD`, `git diff --check`, `git diff HEAD --name-only` and inline `python3` checks against the matrix and Markdown files from `git ls-files -m -o --exclude-standard docs`.

Structural checks passed for unique seven-column records, nonempty methods, child locators, source line bounds, relative Markdown file destinations, all ADR targets, 25 accepted CR records, ten journey recovery rows, register order and hashes, queue coverage, secondary rows and archived proposal IDs. The first combined check contained a missing newline and then mistook the four-digit CR reference for a three-digit requirement. Correcting the checker resolved both without editing expectations. SHA-256 for newline-joined Python list representations of the original four columns was `b99ddac61d2d2da7696d80c43c421aefbf60e179b3148fc9ab10daa5e2a14c17`. These checks supplement the cited semantic reviews.

Runtime RED is inapplicable to documentation. Technical validations, application tests, database, browser, CI, release and real artifact checks remain Not Run. The next workstream is W4 eligibility and validation planning. Actual experiments need separate authorization. W5 allocates task coverage and hard dependencies. W6 validates AGENTS and dry runs. W7 covers readiness. EB-001, milestone, risk and release acceptance remain with the owner.
