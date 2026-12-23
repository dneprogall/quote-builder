---
id: EVID-M00-W3-PERIOD-20261218
title: Dashboard period and architecture queue review
type: evidence
status: Draft
scope: M00 / W3 / UJ-009 and architecture
---
# Period and architecture review on 2026-12-18

The owner approved [CR-0007](../governance/CR-0007.md) with a 30-day default. DSH-034 through DSH-044 extend the [matrix](../governance/requirements-traceability.md). A valid explicit period still takes precedence. Six months remains available.

## Calendar evidence

The examples use UTC dates and include the start at midnight. The upper bound is the shared reference instant. Issue date, update time and the browser time zone do not select records.

| Reference date | 30 days | 90 days | 6 months | 12 months |
|---|---|---|---|---|
| 2026-12-18 | 2026-11-19 | 2026-09-20 | 2026-07-01 | 2026-01-01 |
| 2025-03-01 | 2025-01-31 | 2024-12-02 | 2024-10-01 | 2024-04-01 |
| 2024-03-01 | 2024-02-01 | 2023-12-03 | 2023-10-01 | 2023-04-01 |
| 2027-01-01 | 2026-12-03 | 2026-10-04 | 2026-08-01 | 2026-02-01 |

Python standard-library date arithmetic checked the four examples and counted calendar months touched by each 30-day window ending from 2000-01-01 through 2399-12-31. Of 146,097 dates, 7,200 covered one month, 138,594 covered two and 303 covered three. On 1 March 2025, a single eligible February quote requires January and March zero labels. With no eligible quotes the entire chart uses the empty state. Do not trim valid edge months.

For 6 and 12 months, stepping backwards one month at a time agreed with month-index subtraction at all 4,800 month starts. At noon UTC on 18 December 2026, timestamps one microsecond before the 30-day start, at the start, at the reference time and one microsecond after it yielded excluded, included, included and excluded respectively at offsets −08, +00, +03 and +14. These are independent calendar checks. The real query, demo, UI and database evidence is still pending.

## Architecture queue

The numbers below are physical lines in the historical [review queue](M00-W3-source-corrections/REVIEW-QUEUE.md). These 104 distinct entries are additional to the [previous 160](M00-W3-dashboard-review.md). The groups identify review findings without deleting obligations or accepting candidate ADRs. Of 558 entries, 294 fall outside these two passes. Some have separate evidence elsewhere.

| Queue lines | Trace and disposition |
|---|---|
| 8, 17, 28, 47, 63, 71, 86, 97, 150, 163 | Table headers identify how to read the adjacent rows. Keep the tables intact. No separate behavior ID is needed for a heading. |
| 10–15 | ARC-082 through ARC-087 specify permitted dependency directions. Exercise both allowed imports and forbidden SDK, cross-feature and reverse dependencies under ARC-013. |
| 19–23 | ARC-088 through ARC-092 separate local, local CI, preview, public and private production contexts. Check wrong-target denial separately from public availability. |
| 24–25 | ARC-014 through ARC-017, ARC-104, ARC-124 and SEC-004 cover configuration and secrets. Check safe placeholders and actual artifact boundaries. Exact environment names and provider validations remain open. |
| 27, 30–43 | The [compatibility inventory](../architecture/dependency-compatibility.md) distinguishes runtime, UI, design, localization, forms, data, finance, reordering, PDF, charts, FX, demo, testing and engineering tools. Preserve VAL-005 and each earlier applicable gate, especially SPK-08 through SPK-11. No package or version is adopted here. |
| 44–45 | ARC-105 through ARC-115 cover compatibility, licensing, evidence and owner approval. Validate actual pinned versions and lockfile behavior under CI-016 and CI-017. |
| 49–52 | PRD-001, AUT-004, ARC-046 and DB-015 distinguish field errors, credentials, expiry and unavailable records. Verify preserved input, safe localized messages, cleanup and denial without cross-owner disclosure. |
| 53–55 | CLT-018, QTE-016, ARC-069, ARC-126 and ARC-127 distinguish stale versions, constraints and transient reads. Preserve drafts and reconcile uncertain writes. Exact recovery controls remain open. |
| 56–59 | ARC-047, FX-010 through FX-013, PDF-017 and ARC-131 distinguish corrupt storage, stale rates, failed export and rendering failure. Check recovery separately and preserve unrelated state. |
| 65–69 | The system overview describes responsibilities. ARC-082 through ARC-086 constrain imports. DB-026, DB-035, DB-047 and DB-048 separately require atomic persistence, version checks and database isolation. |
| 73–74, 77–84 | ARC-028 through ARC-032 cover route families and preview restrictions. The register confirms the mode split, while the exact paths lack historical confirmation. See [CR-0008](../governance/CR-0008.md). Queue lines 75–76 were reviewed previously. |
| 88–96 | ARC-093 through ARC-101 assign server state, drafts, list URLs, totals, transient UI, session, preferences, demo records and public rates. Check for duplicated mutable totals or private persisted caches. |
| 99, 102–103 | DB-003, ARC-073, SEC-012 and SEC-013 cover post-confirmation refresh and cleanup. Verify client updates refresh affected document details, demo reset preserves production data and account changes discard previous private results. |
| 152–159 | ARC-116 through ARC-123 preserve all eight performance targets. Require VAL-012 methodology and separate field and lab evidence before assessing results. |
| 165–182 | All 18 threat descriptions have proposed controls and verification in the [secondary review](M00-W3-decision-review.md). The correspondence is by subject. Do not assign historical TH numbers from row order. |

## Decision boundary and revision

[Routing](../architecture/routing-and-navigation.md) L13 and L38 and the [W2 review](M00-W2-architecture/REVIEW.md) identify missing Stage 07 details. Local searches for path literals, default sorts, pagination and history settings found working notation and the confirmed client page size. The original user journeys and register do not establish those missing details. CR-0008 is a current proposal only. It has no effect on the approved dashboard period.

Planning review on macOS arm64 at `master` revision `918365067824cda2099e3a79430ed7edfa512cd3` with previous W3 edits present. Input matrix SHA-256 was `fcaf4274703bdc25d1db0d790a9922d36c20cab81bbed1fde765e46f2877cfb1`. No application code, dependency, provider, protected test or task status changed. RED is inapplicable. W3 remains open.

Passed on 2026-12-18. `git diff --check` and Python checks confirmed the 868-entry input prefix hash, 879 unique matrix IDs and valid source locators, relative links across 34 local documents, calendar cases and exact coverage of the 104 architecture rows. The first combined check reused a variable for a date and an ID lookup. Restoring the lookup fixed the checker without changing the expected results.
