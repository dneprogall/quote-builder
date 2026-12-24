---
id: EVID-M00-W3-CURRENCY-20261218
title: Currency changes and SRC-01 reconciliation
type: evidence
status: Draft
scope: M00 / W3 / planning
---
# Currency and source review on 2026-12-18

The owner accepted [CR-0004](../governance/CR-0004.md). QTE-080 through QTE-093 refine QTE-055 through QTE-057. Only confirmed changes affect the draft. DSH-020 records the separate existing requirement for source-currency groups. [CR-0005](../governance/CR-0005.md) concerns only approximate dashboard amounts and is pending.

## Currency verification design

Use independent decimal examples before any editor implementation. In each mode, cancel from both clean and dirty drafts. Check a confirmed switch during editing, the retained invalid fixed discount, rejection of both save paths, then correction and successful persistence. Inspect preview and PDF before and after persistence. Compare the supported scales without applying a provider rate. Check that entering an invalid price preserves the raw value and prior currency. Never infer transport or engine correctness from example arithmetic.

## Original source coverage

The table uses SRC-01 suffixes from the [historical crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md). The [consolidation register](../governance/consolidation-register.md) determines dispositions. Links below are proposed trace corrections and checks. Rows previously reviewed are included by reference so the full first source can be followed in order.

| Rows | Trace | Review or remaining verification |
|---|---|---|
| 001 | I18N-001, PRD-013, REL-010 | Verify both languages and required quality gates. Historical urgency confers no release authority. |
| 002 | AGT-014, AGT-033, AGT-043 and AGENTS sections 2–3 | Verify scope, context and evidence before execution. No automatic batch authorization. |
| 003 | ARC-011, DS-009, DS-011, DS-012 and [design system](../design/design-system.md) L14 | Inspect shared wrappers and stories before use. Chart and PDF exceptions apply only to rendering. |
| 004 | TST-027, TST-035, TST-036 | Check each behavior-bearing export and applicable error paths independently of percentage coverage. |
| 005 | TST-032, TST-033, AGT-001, AGT-004 | Preserve test-first workflow and failure evidence. No artificial RED for documentation. |
| 006 | ARC-051, DB-047, DB-048, DB-050, INF-017, INF-023, INF-024 | Inspect migrations and grants, public client configuration, backend inventory, project count and cost eligibility separately. |
| 007 | PRD-003, [scope](../product/product-scope.md) L13–17 and [change control](../governance/change-control.md) | Distinguish deferred features from exclusions. Require owner scope approval before adding excluded work. |
| 008 | SEC-004, SEC-009, SEC-031 through SEC-034, TST-028 | Inspect artifacts and verify actual local owner isolation and anonymous denial. |
| 009 | PRD-002, DEM-001, DEM-002, ARC-038 | Exercise real authenticated CRUD and verify seeded demo uses separate storage and cache. |
| 010 | DOC-033, DOC-034 | Historical reporting instructions are superseded by REC-08. |
| 011 | PRD-004, FIN-011, UX-006, SEC-004 | Observe independent completion of the quote flow on mobile and desktop and inspect public data boundaries. |
| 012 | QTE-008, QTE-009, QTE-010, QTE-011, QTE-052, PDF-001 | Retain edit, duplicate and delete. The original archive step was excluded. |
| 013 | AUT-003, AUT-005 through AUT-010 | Check protected navigation and session restoration and cleanup. Password change remains gated by VAL-006. |
| 014 | PRF-010 through PRF-016, PDF-018, PDF-019 | Distinguish read-only account email from business contact email. Incomplete business details affect PDF eligibility only. |
| 015 | PRF-004, PRF-005, PRF-017 through PRF-020, I18N-007, DS-017 | Verify fresh USD, zero tax, English and light defaults. Restore preferences per account without automatic detection. |
| 016 | AUT-004, ARC-039, ARC-046 | Check localized invalid credentials, pending session resolution, expiry cleanup and eligible retries. |
| 017 | DSH-003, DSH-006 through DSH-010, DSH-013, DSH-015 through DSH-020 | Verify four counts and two monetary KPIs separately. Use owner and UTC boundaries, recent five and independent availability. The sixth KPI uses Paid totals. |
| 018 | DSH-011, DSH-012, DSH-005 and [catalog](../design/component-catalog.md) L26 | Check both charts, accessible alternatives, empty data and independent failures. Chart metric definitions cannot be inferred from an illustration. |
| 019 | DSH-014 | Check the Create Quote action enters the editor in the current mode. |
| 020 | CLT-001, CLT-005 through CLT-013 | The amended client email is required. Verify account scope, optional contacts, timestamps and version. |
| 021 | CLT-017, CLT-020 through CLT-024, DB-044 | Verify 300 ms debounce, sort, page size 20, URL restoration and deletion denial under a concurrent reference. |
| 022 | CLT-014, DB-023 | Verify related quotes for the selected client with no cross-owner disclosure. |
| 023–028 | [Quote review](M00-W3-quote-review.md) | Quote CRUD, validation, ordering and document output. CR-0002 and CR-0003 subsequently resolved item and copy choices. |
| 029–030 | [Decision review](M00-W3-decision-review.md), REC-03 and REC-05 | Mutation feedback, public demo entry, storage loss and reset isolation. |
| 031 | NAV-001, UX-024, REL-013, REL-014, REL-021 | Compare published screenshots with actual synthetic UI. Deployment requires separate authorization. |
| 032–036 | [Quote review](M00-W3-quote-review.md) and CR-0004 | Exact arithmetic, bounds, saved parity and currency switching. Dashboard rounding awaits CR-0005. |
| 037 | QTE-018 through QTE-021, DB-038, DB-039, ARC-069 | Race two creations and handle manual collisions without overwriting. No gapless numbering promise. |
| 038 | QTE-002, QTE-012, QTE-059, ARC-075 | Check manual status changes without delivery or payment effects. |
| 039 | [Decision review](M00-W3-decision-review.md), deferred rows | Keep optional templates, branding, extensions and shortcuts out of P0. |
| 040 | PRD-014 through PRD-018, QTE-002 and product scope L17 | Check wider exclusions directly against the register, including collaboration, inventory, realtime, CSV, audit log, AI and accounting. Individual links for all exclusions remain incomplete. |
| 041 | ARC-010, ADR-0002, [dependency direction](../architecture/dependency-compatibility.md) L16–17 | React, strict TypeScript, Vite and React Router are selected directions. Versions await VAL-005. |
| 042 | ARC-001, ARC-004, ARC-008, ARC-009 | Verify feature ownership, public imports, ports and adapters. Historical folder suggestions do not freeze aliases. |
| 043 | ARC-034 through ARC-038, [state ownership](../architecture/state-management.md) | Check cancellation or stale-response protection and no second mutable copy of server data. |
| 044 | ARC-008, ARC-038, DEM-001, TST-031 | Require shared repository behavior and isolated versioned local persistence across reload. |
| 045 | ARC-067, ARC-076, DB-019, ADR-0003 | Validate React Hook Form and Zod boundaries separately from independent database constraints. |
| 046 | FIN-014, ARC-112 through ARC-115, ADR-0011 | Preserve decimal arithmetic and gate the candidate renderer on SPK-10. No date dependency is automatically approved. |
| 047 | TST-025, TST-028, DS-012 | Check test stack compatibility and distinguish controlled application failures from mandatory real integration. |
| 048 | TASK-0011, TASK-0013, TASK-0019, SEC-004, ARC-022 | Review example configuration, formatting, lint, GitHub Actions and sanitized output. Dedicated tool requirement IDs remain incomplete. |
| 049 | [Decision review](M00-W3-decision-review.md), deferred rows | Keep external telemetry deferred and privacy constraints visible. |
| 050 | ARC-055, ARC-056, ARC-116 through ARC-123 and [performance](../architecture/performance.md) L27 | Inspect lazy chunks and measured budgets. Lab results alone cannot establish field p75 metrics. |
| 051–056 | [Quote review](M00-W3-quote-review.md) | Profile, clients, aggregates, storage and ownership. |
| 057–066 | [Item review](M00-W3-item-review.md) | Design and testing requirements. |
| 067–093 | [Delivery review](M00-W3-duplication-review.md) | Milestone allocation, acceptance evidence, scope exceptions and historical instructions. |

## Evidence scope

Planning review on macOS arm64 at `master` revision `918365067824cda2099e3a79430ed7edfa512cd3` with prior W3 changes. Input matrix SHA-256 was `a7860e9fc63e2956709309129f496eca4743e493df7dca43756c339bed073089`. Original sources and protected expectations remain unchanged. Full first-source row coverage does not establish atomic completeness, accepted ADRs or task readiness. SRC-02 and other W3 work remain open.

Python Decimal calculations used synthetic directed rates only. The two example group sums in CR-0005 both round once to USD 0.03. Rounding groups first yields USD 0.02 and USD 0.04 respectively. No provider request, financial implementation, application test or database check ran. RED is inapplicable to documentation review.

Passed on 2026-12-18. `git diff --check` reported no whitespace errors. Python standard-library checks confirmed the 827-entry input prefix hash, 842 unique matrix IDs with valid source paths and line bounds, relative links across 24 local documents, coverage of rows 001–093 exactly once in the review table, six currency scale calculations and both synthetic aggregate examples.
