---
id: SPEC-PRD-UJ
title: User Journeys
type: specification
status: Draft
scope: QuoteBuilder P0
---
# User Journeys

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

The following canonical journey groups summarize approved behavior. The owner approved UJ-001–UJ-010 in place of historical J01–20/UJ01–20 numbering. This supersedes numbering only; all approved behavior, alternative flows, failure and recovery requirements remain applicable.

| ID | Journey | Expected outcome |
|---|---|---|
| UJ-001 | Public reviewer | Landing → Try Demo → create client/quote → preview/PDF → reset safely |
| UJ-002 | New account | Signup warning → signup → authenticated session → profile/settings |
| UJ-003 | Returning user | Sign in → restore session → dashboard → sign out with cleanup |
| UJ-004 | Client management | Search/filter navigation → create/edit/detail → delete if unreferenced |
| UJ-005 | Quote creation | Select or create client → items/reorder → discounts/tax → save → details |
| UJ-006 | Quote editing | Edit → validate → save or preserve input on conflict → dirty guard |
| UJ-007 | Quote management | List URL state → detail → status/duplicate/delete |
| UJ-008 | Export | Saved preview → eligible business details → Save & Export → actual PDF |
| UJ-009 | Dashboard | Period → counts/charts/recent → approximate FX or clear unavailable state |
| UJ-010 | Preferences | Theme/language switch → persistence → account isolation |

Each journey MUST cover applicable failure and recovery paths; detailed acceptance criteria remain task-level work.

## Journey traceability — core flows

These links cover core outcomes. The failure and recovery table below traces PRD-007 to observable cases. Detailed acceptance criteria and verification remain task-level work.

| Journey | Requirement IDs | Coverage |
|---|---|---|
| UJ-001 | NAV-001, NAV-004, DEM-001, DEM-003, DEM-005, DEM-006, DEM-007, CLT-001, QTE-008, PDF-001, PDF-011 | Landing, isolated demo, create, export and reset |
| UJ-002 | AUT-002, AUT-006, AUT-009, PRF-001, PRF-002 | Signup warning, session and profile |
| UJ-003 | AUT-007, AUT-008, AUT-009, AUT-004, AUT-005, DSH-001 | Authentication, recovery states and cleanup |
| UJ-004 | CLT-001, CLT-002, CLT-003, CLT-004, CLT-020, CLT-021, CLT-022, CLT-023, CLT-024, CLT-025, CLT-026 | CRUD, list, related quotes and conflicts |
| UJ-005 | CLT-015, CLT-016, QTE-008, QTE-018, QTE-023, QTE-028, QTE-033, QTE-034, QTE-035, QTE-036, QTE-037, QTE-038, QTE-039, QTE-013, QTE-007 | Client selection, editor, calculations and save |
| UJ-006 | QTE-009, QTE-013, QTE-014, QTE-015, QTE-016, QTE-017, QTE-040 | Edit, conflict and dirty guard |
| UJ-007 | QTE-006, QTE-007, QTE-010, QTE-011, QTE-012, QTE-004, QTE-045, QTE-046, QTE-047, QTE-048, QTE-049, QTE-050 | List, detail, status, duplication and deletion |
| UJ-008 | PDF-001, PDF-002, PDF-003, PDF-012, PDF-013, PDF-014, PDF-015, PDF-016, PDF-017, PDF-018, PDF-019 | Preview, eligibility, save and export failures |
| UJ-009 | DSH-001, DSH-002, DSH-003, DSH-004, DSH-005, DSH-015, DSH-016, DSH-019, DSH-020 through DSH-044 | [Period](../governance/CR-0007.md), aggregates, FX, [monthly series](../governance/CR-0006.md) and independent failures |
| UJ-010 | PRF-002, PRF-017, PRF-018, PRF-019, PRF-020, I18N-005, AUT-005 | Preferences, persistence and isolation |

## Failure and recovery traceability

Use synthetic fixtures. Each row links a failure to a separate recovery observation in the [matrix](../governance/requirements-traceability.md). Exercise confirmed failures separately from uncertain write outcomes. ARC-127 and DB-072 require reconciliation before repeating a write with unknown outcome.

| Journey | Failure to exercise | Recovery observation | Requirement IDs |
|---|---|---|---|
| UJ-001 | Demo storage is corrupt, unsupported or full. | Show the specific local error. Preserve existing data until explicit recovery. Verify reset isolation and stale draft handling in a second tab under [CR-0025](../governance/CR-0025.md). | DEM-011, DEM-024–032, DEM-033–054, PRF-027, NAV-033 |
| UJ-002 | Registration fails or profile initialization is interrupted. | Show localized feedback. On valid session restoration check one owned profile without overwriting existing choices. | AUT-006, AUT-020–021, AUT-026–028, PRF-030 |
| UJ-003 | Invalid credentials or expiry during private access. | Block private content, clear expired state and search references, then verify sign-in restores only the active account and a safe destination. | AUT-014–015, AUT-022–024, NAV-031, PRF-038 |
| UJ-004 | A client changes during editing or gains a quote before deletion. | Retain stale input for review. Reject the referenced deletion. Require fresh confirmation after a version conflict. | CLT-003, CLT-018, DB-062–065, DB-070 |
| UJ-005 | A manual number collides or a fixed discount exceeds the subtotal. | Keep the draft, correct the indicated field and verify one successful aggregate with the intended ordered lines. | QTE-013, QTE-090–091, QTE-104–106, QTE-116 |
| UJ-006 | Save conflicts or fails while newer edits exist. | Compare retained input and dirty guard, review current data and verify a late response cannot erase the newer changes. | QTE-014–017, QTE-040, DB-062–063 |
| UJ-007 | A search reference expires, a status action is stale or an item disappears before deletion. | Recover valid filters and sorting, explain search re-entry and require fresh actions after conflicts. Never report a missing record as successfully deleted. | NAV-035–038, DB-061–065, DB-071 |
| UJ-008 | Missing business contact, failed save or failed rendering after a successful save. | Correct contact eligibility, prevent export after save failure and retry rendering from the confirmed clean revision without another save. | PDF-014–019, ARC-064 |
| UJ-009 | A section fails independently or a required rate is absent. | Keep unrelated results visible, suppress partial totals and compare restored values after the affected source recovers. | DSH-005, DSH-018, FX-032–033 |
| UJ-010 | A preference write fails or completes after an account switch. | Preserve newer active edits, report failure and ignore inactive responses. Reopen each account to check its own saved choices. | PRF-031–039 |
