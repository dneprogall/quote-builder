---
id: EVID-M00-W3-DUPLICATION-20261218
title: Duplication decision and original delivery requirements
type: evidence
status: Draft
scope: M00 / W3 / planning
---
# Duplication and delivery review on 2026-12-18

The owner approved [CR-0003](../governance/CR-0003.md). QTE-067 through QTE-079 in the [matrix](../governance/requirements-traceability.md) complement the existing identity, date, status, access and atomicity rules. TASK-0101 remains Planned.

## Duplication verification design

Use an owned, saved Paid quote with an expiry, title, multiline notes and two different lines. Change current profile defaults and leave an unsaved edit in the source editor. Exercise the same repository contract in demo and production with synthetic data.

- Compare the new header and ordered inputs with the saved source. Check absent optional fields separately. Compare totals against independent examples. Use the current live client and business details for documents.
- Check that all new item IDs differ from source IDs. Reordering inside the new quote then preserves its new IDs under CR-0002. Check the original after editing and deleting a copied item.
- Inspect new record metadata and owner-scoped numbering. Deny unauthorized sources without revealing their existence. Check a late failure in a real local database and verify that neither a partial duplicate nor a changed source persists. Reconcile unknown outcomes before retrying.

## Original source review

These findings supplement the historical [crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md). The [register](../governance/consolidation-register.md) controls disposition. The [task index](../implementation/task-index.md) supplies candidate review points only. This review neither validates the proposed serial graph nor accepts task allocations.

| SRC-01 row | Trace | Review finding or remaining check |
|---|---|---|
| 067 | CI-017, DOC-033, TASK-0011 through TASK-0020, TASK-0022 | Foundation precedes router work. Use ADRs and the task index for decisions and progress. Verify clean setup, example configuration and blockers in the README. |
| 068 | DS-011, DS-012, DS-016, UX-006, TASK-0027 through TASK-0035 | Check tokens, theme, responsive shell, navigation, focus and documented primitives before dependent screens. |
| 069 | ARC-038, TST-015, TST-031, DB-047, TASK-0064 | Establish isolated server state and error handling, verify each data slice with real policies and require independent financial cases before engine and editor. |
| 070 | AUT-001, AUT-005, PRF-017, PRF-018, I18N-005 | Check protected navigation, restoration, account switching and immediate language switching. |
| 071 | CLT-003, CLT-018, CLT-020 through CLT-024, DB-044 | M04 covers CRUD. Keep related quotes and referenced deletion visible in TASK-0104 and TASK-0105. Exercise search races and FK denial. |
| 072 | QTE-013, QTE-039, QTE-060, QTE-067 through QTE-079, PDF-003 | M05–M07 connect finance, persistence, editor, duplication and export. Check failure recovery and mobile and desktop journeys. |
| 073 | DSH-005, DSH-018, DSH-019, DEM-001, DEM-003 | Check aggregate isolation, missing FX, public access, reset and absence of production writes. |
| 074 | TST-034, SEC-031 through SEC-034, A11Y-006, ARC-055 | Full M10 checks supplement earlier gates. Record real browser, database, keyboard and performance evidence. |
| 075 | ARC-090, INF-021, REL-013, REL-014 | Preview is demo-only. External telemetry remains deferred. Production requires exact revision and target approval. |
| 076 | PRD-005, REL-001, REL-004, TASK-0160 | Verify public documentation, setup, architecture, limitations, CI, screenshots, demo and case study before claiming delivery. Confirm documentation timing in W5 because portfolio evidence appears last in the preliminary sequence. |
| 077 | PRD-002, PRD-004, TST-028 | Prove authenticated persistence by rereading clients and quote aggregates in a fresh session against local Supabase. |
| 078 | ARC-011, DS-009, DS-012, DS-013 | Review all screens for shared controls and tokens and inspect Storybook states. |
| 079 | TST-027, TST-035 through TST-046 | Verify meaningful behavioral assertions independently of coverage thresholds. |
| 080 | FIN-002, FIN-011, PDF-026 | Compare saved, preview and exported values against independent decimal expectations. |
| 081 | AUT-010, DB-047 through DB-049, SEC-031 through SEC-034 | Check route denial and database isolation separately, including known foreign child IDs. |
| 082 | I18N-001, I18N-003, UX-006, A11Y-004 | Include both languages and themes across mobile, tablet, desktop, reflow and zoom checks. |
| 083 | CLT-020 through CLT-024, QTE-045 through QTE-050, ARC-034 | Check debounce, stale responses, history and page reset. Do not infer quote page size from clients. |
| 084 | PRD-001, ARC-019, PRD-011, PRD-012 | Distinguish loading, empty, retryable error and invalid input. Confirm destructive actions and reject premature success. |
| 085 | DEM-001 through DEM-007, TST-048 | Verify independent public entry and reset without credentials or production access. |
| 086 | CI-022 through CI-026, TST-034 | Verify lint, type checking, tests, build and browser flow. Missing mandatory checks must fail the gate. |
| 087 | PRD-005, NAV-001, TASK-0160 | Inspect English case study, actual synthetic screenshots, architecture tradeoffs and limitations separately from app behavior. |
| 088 | SEC-004, REL-010 through REL-016, REL-021 through REL-024 | Require security review and authorized synthetic smoke against the selected build. No deployment is implied. |
| 089 | ARC-035, ARC-038, QTE-033 through QTE-036 | Apply the selected web scope and drag-and-drop allocation. Do not import unrelated portfolio capabilities. |
| 090 | PDF-001, PDF-003, PDF-026 | Explicit PDF exception survives the unchecked portfolio option. Verify actual saved-revision export. |
| 091 | PRD-008, PRD-010 | Other mobile products and multi-app onboarding remain outside this project. Responsive mobile web remains required. |
| 092 | DOC-033, DOC-034 | Checkboxes record source selection. Only the task index supplies status. W5/W6 verification remains pending. |
| 093 | AGT-043, AGENTS sections 2–3 | Historical prompts provide no implementation authority. Recheck baseline, task readiness and current owner authorization. |

## Review evidence

Planning under [handoff step 3](../implementation/local-handoff.md) on macOS arm64, branch `master`, HEAD `918365067824cda2099e3a79430ed7edfa512cd3`, with earlier W3 changes. Input matrix SHA-256 was `f9462e27d127ecd63df7d7edb56fc19318047ebce6dd814232d86e65c84ef1e6`. Source line checks preserve this revision context. Historical crosswalk files remain intact.

For [CR-0004](../governance/CR-0004.md), Python Decimal with ROUND_HALF_UP yielded 0 for 0.49 rounded to integers and 1 for 0.98. Thus two units at 0.49 with a valid fixed discount of 0.98 can become a zero subtotal with discount 1. The proposed interaction requires an owner decision. This example is illustrative and changes no golden or financial rule.

Documentation review only. No application, database, browser or provider tests ran. RED is inapplicable. W3 remains open for other source groups, queue classification, ADR mapping and verification details.

Passed on 2026-12-18. Git diff whitespace checks passed. Python standard-library checks confirmed 827 unique matrix IDs with valid file and line locators, preservation of the previous 814 entries, resolved relative links across 19 changed or untracked files, all 27 source rows in this review and six independent decimal rounding checks. No task or acceptance status changed beyond the owner decision recorded above.
