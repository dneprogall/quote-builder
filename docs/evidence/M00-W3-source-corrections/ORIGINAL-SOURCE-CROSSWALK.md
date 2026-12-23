# Original-source row crosswalk — R19

All original disposition rows indexed against the exact source snapshots. Candidate links are lexical retrieval suggestions, NOT semantic acceptance. Rejected rows retain the approved exclusion disposition; deferred rows retain their deferral and require scope confirmation. No implementation verification.

| Row key | Source lines | Disposition | Register destination | Candidate requirement IDs | Review state |
|---|---|---|---|---|---|
| SRC-01-ROW-001 | 3 | Amended | Historical draft; English/Russian UI; quality and P0 gates take precedence over speed. Product vision and governance. | PRD-005, I18N-001, PRD-004, PRD-006, QTE-042 | Candidate links; semantic review pending |
| SRC-01-ROW-002 | 7 | Superseded | Bounded role, task/batch authorization, ADRs, escalation and factual reporting; no automatic execution. | FX-004, AGT-040, SEC-016 | Candidate links; semantic review pending |
| SRC-01-ROW-003 | 10 | Consolidated | Design-system-only UI, tokens, wrapped third-party primitives, documented APIs, tests and stories before use; chart/PDF exceptions; responsive accessibility; no arbitrary feature styling. | ARC-011, DS-020, ARC-012, DS-012, DS-009 | Candidate links; semantic review pending |
| SRC-01-ROW-004 | 11 | Preserved | Test all behavior-bearing exports, hooks, stores, adapters and reusable components; applicable happy/invalid/empty/loading/error/permission cases; exclude trivial types/barrels; meaningful coverage. | TST-027, TST-026, TST-004, AGT-006, DS-002 | Partial: trivial exports exemption and applicable feature paths in Testing Strategy L13; independent IDs pending |
| SRC-01-ROW-005 | 12 | Amended | Test-first RED/GREEN/refactor, targeted then integration and mandatory gates; never disable failing tests. | TST-032, TST-033, AGT-004, AGT-015 | Reviewed: TDD and mandatory gate protection |
| SRC-01-ROW-006 | 13 | Consolidated | Supabase only; no custom server/API/business endpoints; SQL migrations, setup, RLS, no client service role; $0 and max one hosted project. | INF-020, INF-023, INF-024, ARC-051, DB-013, DB-018, DB-024 | Partial: migration/setup and full RLS coverage need explicit mapping |
| SRC-01-ROW-007 | 14 | Preserved | P0 only before release; P1 deferred; OUT requires scope change. | PRD-003, REL-010 | Partial: OUT scope-change rule needs independent link |
| SRC-01-ROW-008 | 15 | Amended | No secrets, unsafe HTML or cross-owner access; RLS on owned tables; mandatory real local separate-user tests. | SEC-001, SEC-004, DB-018, DB-015, TST-010, TST-028 | Partial: explicit RLS policy coverage needs additional mapping |
| SRC-01-ROW-009 | 16 | Consolidated | Real authenticated CRUD; isolated seeded local demo, no production writes. | PRD-002, PRD-004, DEM-001 | Partial: seed and permanent demo label need explicit mapping |
| SRC-01-ROW-010 | 17 | Superseded | Task-index authoritative; task reports, evidence and milestone review; source selection is not progress. | — | Register authority confirmed (REC-08); requirement-level link pending W5/W6 |
| SRC-01-ROW-011 | 21,25 | Preserved | Responsive freelancer/small-business quotation workflow, safe public demo, deterministic calculations, mobile/desktop and privacy. | PRD-004, CLT-025, TST-008, UX-010, ARC-091 | Candidate links; semantic review pending |
| SRC-01-ROW-012 | 23 | Amended | Primary flow retained except archive excluded; saved preview/PDF, edit/duplicate/delete. | QTE-001, PDF-001, DSH-014, CLT-025, QTE-051 | Candidate links; semantic review pending |
| SRC-01-ROW-013 | 30 | Consolidated | Email/password signup/signin/out, protected routes, session restore and cleanup; secure password change P0 subject to VAL-006. | AUT-001, AUT-006, AUT-003, AUT-007, NAV-001 | Candidate links; semantic review pending |
| SRC-01-ROW-014 | 31 | Amended | Editable display/business profile; business name/email required for PDF only; business phone/address optional. | PRF-013, PRF-014, QTE-026, PDF-019, PRF-004 | Candidate links; semantic review pending |
| SRC-01-ROW-015 | 32 | Consolidated | Light/dark default light, EN/RU default EN, no system theme, account preferences, default USD and tax 0. | DS-017, PRF-001, PRF-017, PRF-018, PRF-019 | Candidate links; semantic review pending |
| SRC-01-ROW-016 | 33 | Preserved | Loading, invalid credentials, unauthorized/expired session, retry states. | AUT-004, PRD-001, ARC-098, AUT-009, ARC-019 | Candidate links; semantic review pending |
| SRC-01-ROW-017 | 36 | Amended | Six KPIs including paid count and quoted monetary total excluding rejected/paid; profile-currency approximate FX, recent five, period filter. | DSH-010, DSH-019, DSH-001, DSH-013, QTE-026, QTE-012 | Candidate links; semantic review pending |
| SRC-01-ROW-018 | 37 | Amended | Status donut and monthly chart; meaningful empty states, DS wrapper. | DSH-002, DSH-012, DSH-011, ARC-031, QTE-046 | Candidate links; semantic review pending |
| SRC-01-ROW-019 | 38 | Preserved | Create quote CTA. | DSH-014, DSH-002, QTE-008, CLT-025, QTE-007 | Candidate links; semantic review pending |
| SRC-01-ROW-020 | 41 | Amended | Client CRUD; name and email required, company/phone/address optional; UUID owner/version/timestamps. | CLT-001, CLT-008, CLT-009, CLT-010, CLT-020 | Candidate links; semantic review pending |
| SRC-01-ROW-021 | 42 | Consolidated | Debounce 300 ms, sort, page 20, URL state, confirm deletion, referenced client FK restrict. | CLT-021, DB-044, CLT-017, ARC-095, CLT-004 | Candidate links; semantic review pending |
| SRC-01-ROW-022 | 43 | Preserved | Client details and related quotes. | CLT-014, CLT-002, QTE-006, QTE-023, DB-023 | Candidate links; semantic review pending |
| SRC-01-ROW-023 | 46 | Consolidated | Quote search number/title/client, filters status/client/currency, sorting number/client/issue/created/total only single currency, server pagination and URL restoration. | QTE-045, QTE-046, QTE-047, QTE-048, QTE-049, QTE-050 | Reviewed R19 — Direct |
| SRC-01-ROW-024 | 47 | Amended | Create/edit/duplicate/view/delete; Draft/Sent/Accepted/Rejected/Paid, manual transitions, no email delivery. | QTE-006, QTE-007, QTE-008, QTE-009, QTE-010, QTE-011, QTE-012 | Reviewed R19 — Partial: no email delivery scope exclusion not independently indexed |
| SRC-01-ROW-025 | 48 | Amended | Unique editable number, optional title/expiry/notes, client, issue date, currency, 1–50 items, line percent discounts, quote discount none/percent/fixed, tax and status. | QTE-018, QTE-019, QTE-020, QTE-021, QTE-022, QTE-023, QTE-024, QTE-025, QTE-026, QTE-027, QTE-028, QTE-029, QTE-030, QTE-031, QTE-032, QTE-037, QTE-038, QTE-012 | Reviewed R19 — Direct |
| SRC-01-ROW-026 | 49 | Consolidated | Accessible mouse/touch/keyboard drag and drop plus move controls, stable IDs and order. | QTE-029, QTE-030, QTE-033, QTE-034, QTE-035, QTE-036 | Reviewed R19 — Direct |
| SRC-01-ROW-027 | 50 | Consolidated | Immediate derived totals, atomic save, OCC, preserve newer edits, dirty navigation/unload guard, inline validation. | QTE-013, QTE-014, QTE-015, QTE-016, QTE-017, QTE-039, QTE-040, PRD-001 | Reviewed R19 — Direct |
| SRC-01-ROW-028 | 51 | Consolidated | Saved quote document model with live business/client, HTML preview and client PDF; A4, EN/RU, selectable Cyrillic, pagination, repeated headers, demo disclaimer; no upload; Save & Export. | PDF-001, PDF-005, PDF-006, PDF-007, PDF-008, PDF-009, PDF-010, PDF-011, PDF-012, PDF-013, PDF-014, PDF-015, PDF-016, PDF-017 | Reviewed R19 — Partial: document field inventory and upload exclusion not independently indexed |
| SRC-01-ROW-029 | 52 | Preserved | Confirm destructive actions, success/error toast, empty/loading/error/retry. | PRD-001, ARC-019, ARC-020 | Reviewed R19 — Direct |
| SRC-01-ROW-030 | 55 | Amended | Public Try Demo, isolated versioned localStorage, fictional seed, reset and storage-loss explanation, no shared writable account or prod dependency. | DEM-001, DEM-002, DEM-003, DEM-004, DEM-005, DEM-006, DEM-007, NAV-001, NAV-004 | Reviewed R19 — Direct |
| SRC-01-ROW-031 | 56 | Preserved | Public deployment and synthetic screenshots. | REL-021, NAV-001, UX-024, ARC-102, PRD-005 | Candidate links; semantic review pending |
| SRC-01-ROW-032 | 59 | Preserved | decimal.js, no direct JS floating-point money arithmetic. | FIN-014, FIN-002 | Reviewed R19 — Direct |
| SRC-01-ROW-033 | 60 | Consolidated | Exact decimal strings and NUMERIC; USD/EUR/GBP/CAD/AUD/CHF/TRY/AED 2, JPY 0, KWD 3; lossless transport validation. | FIN-015, FIN-016, FIN-003, FIN-027, FIN-028, FIN-029 | Reviewed R19 — Direct |
| SRC-01-ROW-034 | 61 | Amended | HALF_UP round line gross and discount, sum line nets, quote discount, tax then total; consistent UI/persistence/PDF. | FIN-042, FIN-043, FIN-044, FIN-045, FIN-046, FIN-047, FIN-048, FIN-049, FIN-050, FIN-051, FIN-052, FIN-021, FIN-023, FIN-024, FIN-011 | Reviewed R19/R21 — rounding operand resolved by owner; remaining coverage not certified |
| SRC-01-ROW-035 | 62 | Consolidated | Quantity .001–999999, scale 3; unit price 0–999999999, currency scale; percent 0–100 scale 2; fixed discount ≤ subtotal; nonnegative totals; required client/currency/date/items; expiry ≥ issue. | FIN-030, FIN-031, FIN-032, FIN-033, FIN-034, FIN-035, FIN-036, FIN-037, FIN-038, FIN-039, FIN-008, QTE-023, QTE-024, QTE-025, QTE-026, QTE-028 | Reviewed R19 — Partial: required currency/date distinct from defaults |
| SRC-01-ROW-036 | 63 | Amended | No quote conversion; currency change warns and rounds/revalidates; dashboard approximate FX with no partial misleading total; no PDF FX. | FX-006, FX-007, FX-008, FX-013, DSH-017, DSH-018 | Reviewed R19 — Partial: currency-change warning/round/revalidate not independently indexed |
| SRC-01-ROW-037 | 64 | Consolidated | Owner-unique editable QT-0001 sequence, atomic counter, graceful collisions; not gapless. | QTE-018, QTE-019, QTE-020, QTE-021, DB-038, DB-039, ARC-069 | Reviewed R19 — Partial: non-gapless semantics not independently indexed |
| SRC-01-ROW-038 | 65 | Preserved | Explicit manual status changes, no pretend sending. | QTE-012 | Reviewed R19 — Partial: no pretend sending exclusion not independently indexed |
| SRC-01-ROW-039 | 68 | Deferred | Templates, richer client fields, branding, catalog, advanced dashboard and shortcuts. | CLT-014, DS-001, DS-003, DSH-003, PDF-023 | Deferred; scope link review pending |
| SRC-01-ROW-040 | 71 | Rejected | Email sending integration, payments, invoices, tax guarantees, inventory, collaboration, teams, admin roles, realtime, uploads, CSV, audit log, offline-first sync, AI, complex permissions, accounting, mobile app; account email flows separately P1. | — | Excluded per register; no active obligation inferred |
| SRC-01-ROW-041 | 75 | Preserved | React, strict TS, Vite, React Router. | ARC-010, ARC-060, ARC-094, AGT-017, ARC-097 | Candidate links; semantic review pending |
| SRC-01-ROW-042 | 76–77 | Amended | Feature-first clean boundaries, app/features/shared/infrastructure; shared UI, lib, i18n/config; ports and adapters; final paths in architecture docs. | ARC-011, ARC-087, ARC-001, ARC-084, PRF-003 | Candidate links; semantic review pending |
| SRC-01-ROW-043 | 78 | Consolidated | TanStack Query server state, cancellation/stale response handling, Zustand only small UI state as justified; no duplicated query state. | ARC-035, ARC-097, ARC-093, ARC-043, SEC-014 | Candidate links; semantic review pending |
| SRC-01-ROW-044 | 79 | Amended | Supabase and provider-neutral ports; versioned persistent demo instead of memory-only. | ARC-050, DEM-001, ARC-048, PDF-001, ARC-008 | Candidate links; semantic review pending |
| SRC-01-ROW-045 | 80 | Preserved | RHF, Zod, shared domain validation and DB constraints. | ARC-094, ARC-059, DEM-001, ARC-067, ARC-066 | Candidate links; semantic review pending |
| SRC-01-ROW-046 | 81 | Consolidated | decimal.js, date utility only if needed, candidate react-pdf renderer subject to SPK10. | FIN-014, FIN-001, PDF-004, PDF-006, BAK-007 | Candidate links; semantic review pending |
| SRC-01-ROW-047 | 82 | Preserved | Vitest, RTL, user-event, MSW/repository mocks, Playwright, Storybook. | TST-025, TST-028, ARC-079, DS-001, DS-002 | Candidate links; semantic review pending |
| SRC-01-ROW-048 | 83 | Consolidated | ESLint, Prettier, GitHub Actions, env example; no sensitive telemetry data. | ARC-104, A11Y-023, ARC-024, AGT-018, NAV-002 | Candidate links; semantic review pending |
| SRC-01-ROW-049 | 83 | Deferred | External monitoring and analytics P1; privacy and consent constraints retained. | ARC-024, ARC-104, A11Y-023, ARC-022, PRD-003 | Deferred; scope link review pending |
| SRC-01-ROW-050 | 84 | Consolidated | Lazy routes/heavy features, code splitting, measured optimization and Lighthouse. | NAV-003, AUT-010, AGT-034, CI-030, ARC-031 | Candidate links; semantic review pending |
| SRC-01-ROW-051 | 87 | Amended | Profile owner PK, business/contact/defaults/preferences, OCC; final model in domain/data specs. | PRF-003, UX-013, PRF-006, PRF-008, PRF-009 | Candidate links; semantic review pending |
| SRC-01-ROW-052 | 88 | Amended | Client required email, optional other fields, version and ownership. | CLT-020, CLT-001, AUT-011, CLT-008, CLT-009 | Candidate links; semantic review pending |
| SRC-01-ROW-053 | 89 | Amended | Quote title, Paid status, version, persisted totals and exact fields; final model in domain/data specs. | DOC-007, ARC-077, QTE-046, TST-016, ARC-078 | Candidate links; semantic review pending |
| SRC-01-ROW-054 | 90 | Amended | Line ID, position, description, quantity, unit price, percent discount and parent ownership. | FIN-043, QTE-032, DB-049, FIN-032, FIN-009 | Candidate links; semantic review pending |
| SRC-01-ROW-055 | 91 | Consolidated | Persist required totals for list/dashboard; shared frontend authoritative calculation, DB structural validation; residual trust risk. | ARC-027, ARC-077, FIN-008, QTE-039, ARC-067 | Candidate links; semantic review pending |
| SRC-01-ROW-056 | 92–93 | Consolidated | Owner-scoped RLS, composite owner/client FK restrict, child parent ownership, cascade items, atomic RPC, no direct unauthorized writes, constraints/indexes. | DB-049, DB-023, DB-043, DB-045, QTE-005 | Candidate links; semantic review pending |
| SRC-01-ROW-057 | 97,99 | Consolidated | Foundational DS before use; incremental tokens including semantic colors/type/spacing/radius/shadow/breakpoints/motion where used. | DS-016, DS-017, DS-019, DS-006, DS-020 | Candidate links; semantic review pending |
| SRC-01-ROW-058 | 101 | Preserved | Component catalog: Button, IconButton, Text, Heading, Link, Card, Badge, TextField, Textarea, Select, Checkbox, DateField, NumberField, FormField, Dialog/ConfirmDialog, Toast, Tabs, Table/DataList, Pagination, SearchField, FilterControls, Skeleton, EmptyState, ErrorState, Spinner, AppShell, PageHeader, KpiCard, ChartContainer, LineItemRow, MoneyDisplay; implement as needed before use, not mandatory unused primitives. | DS-001, DS-004, DS-011, DS-003 | Candidate links; semantic review pending |
| SRC-01-ROW-059 | 103 | Consolidated | Relevant variants/states, keyboard/labels/screen reader, behavioral tests/stories, wrapped primitives, feature compositions and reuse promotion. | DS-012, DS-002, DS-003, ARC-003, DS-009 | Candidate links; semantic review pending |
| SRC-01-ROW-060 | 105 | Consolidated | Review changed features for styling/native controls/direct headless imports/duplicate primitives; architecture checks and owner review. | DS-013, DS-009, ARC-012, ARC-011, TST-023 | Candidate links; semantic review pending |
| SRC-01-ROW-061 | 109–111 | Preserved | Unit math/format/validation/URL/selectors/actions/hooks/mappers/errors/i18n; interactive component tests; mocked auth/CRUD/editor/URL/demo integration. | CLT-024, DS-002, DS-012, DS-003, ARC-019 | Candidate links; semantic review pending |
| SRC-01-ROW-062 | 112 | Consolidated | Real browser primary journey incl reorder/PDF/delete/signout, separate demo smoke, synthetic isolated test data. | NAV-001, REL-021, TST-008, TST-009, TST-002 | Candidate links; semantic review pending |
| SRC-01-ROW-063 | 113 | Amended | Real local Supabase A/B/anon RLS tests, not mocks or manual-only substitute. | ARC-089, ARC-088, TST-028, ARC-079, BAK-017 | Candidate links; semantic review pending |
| SRC-01-ROW-064 | 114 | Amended | Actual PDF artifact/content and golden model verification, Cyrillic and multipage scenarios. | FIN-011, PDF-009, PDF-005, PDF-007, PDF-002 | Candidate links; semantic review pending |
| SRC-01-ROW-065 | 115 | Amended | Line/branch reports; finance branch 95%, domain/application/URL/mappers/FX/demo/PDF model 90%, shared utilities 85%; no universal UI/global 100%. | TST-004, FIN-034, ARC-066, ARC-082, ARC-073 | Candidate links; semantic review pending |
| SRC-01-ROW-066 | 116 | Preserved | Outcome-based tests, no whole-page snapshot as sole assertion. | A11Y-008, AGT-008, ARC-062, TST-015, DB-017 | Candidate links; semantic review pending |
| SRC-01-ROW-067 | 121–124 | Superseded | M00 baseline then M01 foundation; router in M02; pinned lockfile, lint/type/test/build, README/env, boundaries/CI, ADRs/tracker and setup blockers. | CI-017, DS-014, CI-018, TST-012, ARC-104 | Candidate links; semantic review pending |
| SRC-01-ROW-068 | 127–130 | Consolidated | M02 DS/theme/shell/nav, tested stories and accessible responsive primitives before feature use. | DS-012, DS-011, ARC-011, ARC-120, DS-016 | Candidate links; semantic review pending |
| SRC-01-ROW-069 | 133–136 | Superseded | Incremental domain/data per slice; M02 Query/errors, M03–05 contracts/schema/RLS, M05 independent finance tests before editor. | FIN-028, DB-007, ARC-067, DB-024, ARC-066 | Candidate links; semantic review pending |
| SRC-01-ROW-070 | 139–142 | Consolidated | M02 i18n/theme foundations, M03 auth/profile/preferences, tests and guards. | PRF-017, PRF-018, AUT-001, AUT-010, PRF-020 | Candidate links; semantic review pending |
| SRC-01-ROW-071 | 145–147 | Consolidated | M04 client CRUD and tests, referenced deletion and related quotes completed M05–06. | DB-023, CLT-014, TST-031, ARC-095, QTE-045 | Candidate links; semantic review pending |
| SRC-01-ROW-072 | 150–153 | Superseded | M05 finance/persistence, M06 editor/list, M07 preview/PDF; mobile/desktop and all listed checks preserved. | PDF-001, ARC-034, ARC-094, CLT-024, FIN-011 | Candidate links; semantic review pending |
| SRC-01-ROW-073 | 156–159 | Superseded | M08 dashboard/FX, demo incrementally M02–09; public no-credentials workflow. | DEM-006, DEM-003, DEM-001, ARC-091, DEM-004 | Candidate links; semantic review pending |
| SRC-01-ROW-074 | 162–163 | Consolidated | Continuous E2E/RLS/a11y/performance; M10 full system verification. | REL-001, BAK-017, REL-019, AGT-031, SEC-032 | Candidate links; semantic review pending |
| SRC-01-ROW-075 | 164 | Amended | Demo-only previews, controlled M11 deployment; telemetry deferred P1. | QG-002, INF-021, REL-020, PRD-003, ARC-057 | Candidate links; semantic review pending |
| SRC-01-ROW-076 | 165–166 | Consolidated | README/setup/architecture/decisions/limitations/screenshots/testing/CI/demo/case study; all P0 and secure green release. | PRD-005, AGT-013, NAV-001, CI-013, REL-010 | Candidate links; semantic review pending |
| SRC-01-ROW-077 | 170 | Preserved | Real authenticated persistence; M03–06. | PRD-004, PRD-002, DB-027, DB-018, TST-009 | Candidate links; semantic review pending |
| SRC-01-ROW-078 | 171 | Preserved | DS-only screens and Storybook; M02–10. | ARC-011, DS-002, DS-004, DS-003, DS-012 | Candidate links; semantic review pending |
| SRC-01-ROW-079 | 172 | Preserved | Behavioral tests and coverage; M01–10. | TST-027, DS-012, TST-006, DS-002, AGT-006 | Candidate links; semantic review pending |
| SRC-01-ROW-080 | 173 | Consolidated | Decimal math and preview/PDF parity; M05–07. | FIN-011, PDF-001, FIN-042, FIN-014, FIN-029 | Candidate links; semantic review pending |
| SRC-01-ROW-081 | 174 | Consolidated | Guards and RLS isolation; M03–06. | ARC-092, AUT-001, SEC-011, ARC-033, ARC-039 | Candidate links; semantic review pending |
| SRC-01-ROW-082 | 175 | Consolidated | EN/RU, themes, responsive and accessibility; M02–10. | A11Y-026, UX-011, PDF-008, PRF-018, ARC-081 | Candidate links; semantic review pending |
| SRC-01-ROW-083 | 176 | Preserved | Search/debounce/filter/sort/page/URL; M04–06. | ARC-095, QTE-050, CLT-024, ARC-034, CLT-021 | Candidate links; semantic review pending |
| SRC-01-ROW-084 | 177 | Preserved | Loading/empty/error/retry/invalid/confirm; M02–09. | PRD-001, ARC-019, AUT-004, QTE-004, ARC-081 | Candidate links; semantic review pending |
| SRC-01-ROW-085 | 178 | Preserved | Safe isolated demo; M02–09. | PRD-004, ARC-088, ARC-091, DEM-001, ARC-100 | Candidate links; semantic review pending |
| SRC-01-ROW-086 | 179 | Preserved | CI and Playwright primary flow; M01–10. | TST-025, DS-014, CI-003, CI-004, CI-005 | Candidate links; semantic review pending |
| SRC-01-ROW-087 | 180 | Preserved | README/screenshots/architecture/tradeoffs/limitations/English case study; M00–11. | PRD-005, DOC-021, DOC-005, CI-013, ARC-056 | Candidate links; semantic review pending |
| SRC-01-ROW-088 | 181 | Preserved | Public secure deployment, no critical errors or unauthorized access; M11. | AUT-013, DB-002, DB-001, DB-003, DB-014 | Candidate links; semantic review pending |
| SRC-01-ROW-089 | 185–188 | Consolidated | Checklist applies selected ALL/WEB and React preferences; only allocated ONE drag/drop. | UX-021, PRF-009, ARC-093, ARC-037, PRF-003 | Candidate links; semantic review pending |
| SRC-01-ROW-090 | 189 | Preserved | Explicit PDF exception. | PDF-004, PDF-025, PDF-022, PDF-015, PDF-024 | Candidate links; semantic review pending |
| SRC-01-ROW-091 | 190–191 | Preserved | Mobile and nonallocated options excluded; four apps portfolio-wide. | PRD-008, DOC-004, DEM-004, DOC-010, QTE-052 | Candidate links; semantic review pending |
| SRC-01-ROW-092 | 192 | Superseded | Selection not progress; task-index replaces original progress file. | — | Register authority confirmed (REC-08); requirement-level link pending W5/W6 |
| SRC-01-ROW-093 | 196 | Superseded | Historical prompt not executable; AGENTS.md, EB-001, explicit authorization and task readiness required. | TST-027, DS-003, DS-004, DS-011, SEC-019 | Candidate links; semantic review pending |
| SRC-02-ROW-094 | 12 | Preserved | Light/dark themes Product/feature specs; Stages 02,06–08 | PRF-017, PRF-019 | Reviewed: direct product specification mapping |
| SRC-02-ROW-095 | 13 | Rejected | System theme No system theme. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-096 | 14 | Preserved | Two languages without restart Product/feature specs; Stages 02,06–08 | I18N-001, I18N-005 | Reviewed: direct product specification mapping |
| SRC-02-ROW-097 | 15 | Preserved | Signup/signin/signout Product/feature specs; Stages 02,06–08 | AUT-006, AUT-007, AUT-008 | Reviewed: direct product specification mapping |
| SRC-02-ROW-098 | 16 | Deferred | Password recovery P1 recovery; no SMTP in P0. | AUT-012, AUT-016, PRD-003, INF-019, BAK-009 | Deferred; scope link review pending |
| SRC-02-ROW-099 | 17 | Preserved | Protected routes Product/feature specs; Stages 02,06–08 | AUT-010 | Reviewed: direct product specification mapping |
| SRC-02-ROW-100 | 18 | Preserved | Dashboard KPIs Product/feature specs; Stages 02,06–08 | DSH-006, DSH-007, DSH-008, DSH-009, DSH-010, DSH-019, DSH-001 | Reviewed: direct product specification mapping; sixth KPI resolved by owner decision W2-OI-01 |
| SRC-02-ROW-101 | 19 | Preserved | CRUD Product/feature specs; Stages 02,06–08 | CLT-005, ARC-007, CLT-001, PDF-004 | Candidate links; semantic review pending |
| SRC-02-ROW-102 | 20 | Preserved | Charts Product/feature specs; Stages 02,06–08 | DSH-011, DSH-012 | Reviewed: direct product specification mapping |
| SRC-02-ROW-103 | 21 | Preserved | Profile Product/feature specs; Stages 02,06–08 | PRF-006, PRF-007, PRF-010, PRF-011, PRF-012, PRF-013, PRF-014, PRF-015 | Reviewed: direct product specification mapping |
| SRC-02-ROW-104 | 22 | Preserved | Settings Product/feature specs; Stages 02,06–08 | PRF-004, PRF-005, PRF-017, PRF-018, PRF-019, PRF-020 | Reviewed: direct product specification mapping |
| SRC-02-ROW-105 | 23 | Preserved | Debounced search Product/feature specs; Stages 02,06–08 | CLT-020, CLT-021, QTE-045 | Reviewed: direct product specification mapping; quote debounce not independently established |
| SRC-02-ROW-106 | 24 | Preserved | Multi-field filters Product/feature specs; Stages 02,06–08 | QTE-046 | Reviewed: direct product specification mapping |
| SRC-02-ROW-107 | 25 | Preserved | Sorting Product/feature specs; Stages 02,06–08 | CLT-022, QTE-047, QTE-048 | Reviewed: direct product specification mapping |
| SRC-02-ROW-108 | 26 | Preserved | Pagination or infinite scroll Product/feature specs; Stages 02,06–08 | CLT-023, QTE-049 | Reviewed: pagination selected; both lists covered |
| SRC-02-ROW-109 | 27 | Preserved | Forms and validation Product/feature specs; Stages 02,06–08 | ARC-066, ARC-067 | Candidate links; semantic review pending |
| SRC-02-ROW-110 | 28 | Rejected | File/avatar/document upload Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-111 | 29 | Preserved | Toast/snackbar notifications Product/feature specs; Stages 02,06–08 | PRD-001, ARC-080, ARC-019, ARC-020 | Candidate links; semantic review pending |
| SRC-02-ROW-112 | 30 | Preserved | Destructive confirmation Product/feature specs; Stages 02,06–08 | QTE-004, ARC-068, ARC-019 | Candidate links; semantic review pending |
| SRC-02-ROW-113 | 31 | Rejected | Bulk actions Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-114 | 32 | Amended | CSV/PDF export PDF P0 exception; CSV excluded. | PDF-025, PDF-022, PDF-004, PDF-024, PDF-023 | Candidate links; semantic review pending |
| SRC-02-ROW-115 | 33 | Rejected | CSV import Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-116 | 34 | Rejected | Realtime updates Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-117 | 35 | Rejected | Admin/User roles Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-118 | 36 | Rejected | Activity log Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-119 | 39 | Preserved | Strict TypeScript/minimal any Architecture; Stages 03–04 | ARC-010 | Reviewed R18: Direct |
| SRC-02-ROW-120 | 40 | Preserved | Feature modules Architecture; Stages 03–04 | ARC-001, ARC-004, ARC-082, ARC-083, ARC-084, ARC-085, ARC-086, ARC-087 | Reviewed R18: Direct |
| SRC-02-ROW-121 | 41 | Preserved | Container/presentational separation Architecture; Stages 03–04 | ARC-084 | Reviewed R18: Partial: container/presentational explicit props and events not independently indexed |
| SRC-02-ROW-122 | 42 | Preserved | Design system/reuse Architecture; Stages 03–04 | ARC-011, DS-009, DS-011, DS-012 | Reviewed R18: Direct |
| SRC-02-ROW-123 | 43 | Preserved | Client state Architecture; Stages 03–04 | ARC-094, ARC-097 | Reviewed R18: Direct |
| SRC-02-ROW-124 | 44 | Preserved | Separate server/UI state Architecture; Stages 03–04 | ARC-093, ARC-094, ARC-095, ARC-097, ARC-035 | Reviewed R18: Direct |
| SRC-02-ROW-125 | 45 | Preserved | Reusable hooks/services Architecture; Stages 03–04 | ARC-084, ARC-003 | Reviewed R18: Partial: reusable hook responsibility not independently indexed |
| SRC-02-ROW-126 | 46 | Amended | Dependency injection/interfaces Explicit ports/adapters and composition; no DI container. | ARC-007, ARC-008, ARC-086 | Reviewed R18: Direct: explicit composition, no DI container |
| SRC-02-ROW-127 | 47 | Preserved | BaaS adapters Architecture; Stages 03–04 | ARC-050, ARC-085, DB-006, DB-007 | Reviewed R18: Direct |
| SRC-02-ROW-128 | 48 | Preserved | Central error handling Architecture; Stages 03–04 | ARC-018, ARC-019, ARC-081 | Reviewed R18: Direct |
| SRC-02-ROW-129 | 49 | Preserved | Lazy loading Architecture; Stages 03–04 | NAV-003, PRD-001, ARC-019, AUT-004, PDF-004 | Candidate links; semantic review pending |
| SRC-02-ROW-130 | 50 | Preserved | Auth boundaries Architecture; Stages 03–04 | SEC-007, ARC-028, SEC-001, SEC-006, ARC-001 | Candidate links; semantic review pending |
| SRC-02-ROW-131 | 51 | Preserved | Environment configuration/example Architecture; Stages 03–04 | ARC-014, ARC-104 | Reviewed R18: Direct |
| SRC-02-ROW-132 | 52 | Preserved | Shared utilities Architecture; Stages 03–04 | ARC-003, ARC-006, ARC-087 | Reviewed R18: Direct |
| SRC-02-ROW-133 | 53 | Rejected | Feature flags Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-134 | 54 | Amended | ADRs Accepted ADRs required. | DSH-008, QTE-012, DOC-002, NAV-002, CLT-001 | Candidate links; semantic review pending |
| SRC-02-ROW-135 | 57 | Preserved | Design tokens Design; Stage 08 | DS-015, DS-020, DS-017, DS-016, DS-018 | Candidate links; semantic review pending |
| SRC-02-ROW-136 | 58 | Preserved | Token themes Design; Stage 08 | DS-015, DS-018, DS-020, DS-017, DS-016 | Candidate links; semantic review pending |
| SRC-02-ROW-137 | 59 | Preserved | Clear component hierarchy Design; Stage 08 | DS-006, DS-004, DS-001, DS-003, UX-020 | Candidate links; semantic review pending |
| SRC-02-ROW-138 | 60 | Preserved | Reusable controls/dialogs Design; Stage 08 | UX-003, CLT-025, QTE-036, CLT-026, A11Y-015 | Candidate links; semantic review pending |
| SRC-02-ROW-139 | 61 | Preserved | Variants/sizes/states Design; Stage 08 | DS-002, DS-012, DS-018, PRD-001, UX-020 | Candidate links; semantic review pending |
| SRC-02-ROW-140 | 62 | Preserved | Loading/skeleton Design; Stage 08 | AUT-004, DS-002, ARC-019, PRD-001, DS-018 | Candidate links; semantic review pending |
| SRC-02-ROW-141 | 63 | Preserved | Empty states Design; Stage 08 | DS-018, DS-002, DS-012, UX-020, AUT-004 | Candidate links; semantic review pending |
| SRC-02-ROW-142 | 64 | Preserved | Error/retry Design; Stage 08 | ARC-019, PRD-001, AUT-004, ARC-081, DS-002 | Candidate links; semantic review pending |
| SRC-02-ROW-143 | 65 | Preserved | Inline validation Design; Stage 08 | ARC-019, PRD-001, CLT-016, ARC-066, CLT-015 | Candidate links; semantic review pending |
| SRC-02-ROW-144 | 66 | Preserved | Accessibility Design; Stage 08 | A11Y-028, DS-003, A11Y-022, A11Y-015, A11Y-002 | Candidate links; semantic review pending |
| SRC-02-ROW-145 | 67 | Rejected | Animations/microinteractions Not selected; no P0 obligation. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-146 | 68 | Rejected | Optimistic UI Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-147 | 69 | Preserved | Storybook Design; Stage 08 | DS-012, A11Y-027, DS-002, TST-025, DS-005 | Candidate links; semantic review pending |
| SRC-02-ROW-148 | 70 | Rejected | Virtualized lists Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-149 | 71 | Preserved | Drag and drop Design; Stage 08 | UX-007, A11Y-018, DS-005, DS-015, UX-005 | Candidate links; semantic review pending |
| SRC-02-ROW-150 | 74 | Preserved | Managed BaaS only Data/integrations; Stages 05–06 | ARC-017, ARC-051, ARC-103 | Reviewed R18: Direct |
| SRC-02-ROW-151 | 75 | Preserved | BaaS auth Data/integrations; Stages 05–06 | ARC-045, AUT-013, ARC-044, PRD-008, AUT-002 | Candidate links; semantic review pending |
| SRC-02-ROW-152 | 76 | Preserved | Cloud database Data/integrations; Stages 05–06 | ARC-092, ARC-103 | Reviewed R18: Direct |
| SRC-02-ROW-153 | 77 | Preserved | Real CRUD Data/integrations; Stages 05–06 | CLT-005, ARC-048, ARC-007, TST-009, TST-002 | Candidate links; semantic review pending |
| SRC-02-ROW-154 | 78 | Preserved | BaaS access rules Data/integrations; Stages 05–06 | DB-018, DB-047, DB-048, DB-049, DB-015 | Reviewed R18: Direct |
| SRC-02-ROW-155 | 79 | Rejected | File storage Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-156 | 80 | Rejected | Realtime subscriptions Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-157 | 81 | Preserved | Query pagination Data/integrations; Stages 05–06 | ARC-095, CLT-023, QTE-049 | Reviewed R18: Direct |
| SRC-02-ROW-158 | 82 | Preserved | Network/auth/permission errors Data/integrations; Stages 05–06 | ARC-018, ARC-019, ARC-046 | Reviewed R18: Partial: individual failure categories require specific mapping |
| SRC-02-ROW-159 | 83 | Preserved | Cancel/ignore stale requests Data/integrations; Stages 05–06 | ARC-040 | Reviewed R18: Partial: cancellation/obsolete response clause not independently indexed |
| SRC-02-ROW-160 | 84 | Amended | Limited retries Limited read retries; no unsafe mutation retries. | ARC-041, ARC-063, DB-002 | Reviewed R18: Partial: bounded transient read retry clause not independently indexed |
| SRC-02-ROW-161 | 85 | Rejected | Optimistic rollback Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-162 | 86 | Preserved | Server cache Data/integrations; Stages 05–06 | ARC-093, ARC-035, ARC-038, ARC-065 | Reviewed R18: Direct |
| SRC-02-ROW-163 | 87 | Rejected | Mobile offline access Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-164 | 88 | Preserved | Client and BaaS validation Data/integrations; Stages 05–06 | ARC-067, DB-019, DB-030, DB-031 | Reviewed R18: Direct |
| SRC-02-ROW-165 | 89 | Amended | Local data versioning/migrations Versioned demo storage; no production offline sync. | ARC-100, ARC-047 | Reviewed R18: Direct: demo only |
| SRC-02-ROW-166 | 90 | Preserved | Safe demo data Data/integrations; Stages 05–06 | ARC-048, ARC-091, ARC-100 | Reviewed R18: Direct |
| SRC-02-ROW-167 | 93 | Preserved | Unit tests Testing; Stage 09 | AGT-016, AGT-004, FIN-032, FIN-033, AGT-001 | Candidate links; semantic review pending |
| SRC-02-ROW-168 | 94 | Preserved | Component tests Testing; Stage 09 | DS-004, DS-001, DS-003, TST-027, AGT-004 | Candidate links; semantic review pending |
| SRC-02-ROW-169 | 95 | Preserved | Integration tests Testing; Stage 09 | AGT-009, TST-028, AGT-004, ARC-107, DS-012 | Candidate links; semantic review pending |
| SRC-02-ROW-170 | 96 | Preserved | E2E primary journey Testing; Stage 09 | TST-034 | Reviewed: canonical browser journey; implementation not run |
| SRC-02-ROW-171 | 97 | Preserved | BaaS/API mocks Testing; Stage 09 | TST-028, TST-025, PRD-008, DS-012, ARC-079 | Candidate links; semantic review pending |
| SRC-02-ROW-172 | 98 | Amended | Visual regression Risk-based visual verification and approved baselines. | UX-018, I18N-003, A11Y-006, UX-019, AGT-031 | Candidate links; semantic review pending |
| SRC-02-ROW-173 | 99 | Amended | Automated accessibility Automated axe and manual accessibility. | A11Y-027, A11Y-011, A11Y-010, A11Y-019, A11Y-014 | Candidate links; semantic review pending |
| SRC-02-ROW-174 | 100 | Consolidated | Performance regression tests Performance budgets and release measurements; no separate regression framework mandated. | ARC-122, ARC-121, AGT-031, ARC-057, ARC-116 | Candidate links; semantic review pending |
| SRC-02-ROW-175 | 101 | Preserved | Coverage reports Testing; Stage 09 | TST-004, TST-006, AGT-014, SEC-017, AGT-006 | Candidate links; semantic review pending |
| SRC-02-ROW-176 | 102 | Preserved | Error/empty/validation tests Testing; Stage 09 | ARC-019, TST-031, AGT-004, ARC-081, AGT-021 | Candidate links; semantic review pending |
| SRC-02-ROW-177 | 105 | Preserved | Lazy loading Performance; Stages 09–10 | NAV-003, ARC-123, AUT-004, ARC-019, ARC-122 | Candidate links; semantic review pending |
| SRC-02-ROW-178 | 106 | Preserved | Code splitting Performance; Stages 09–10 | AGT-034, CI-030, ARC-123, ARC-122, ARC-121 | Candidate links; semantic review pending |
| SRC-02-ROW-179 | 107 | Consolidated | Measured memoization Measure before optimizing; no speculative memoization. | — | Reviewed: unchecked source; conditional measured optimization per register, not mandatory memoization |
| SRC-02-ROW-180 | 108 | Rejected | Virtualization Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-181 | 109 | Preserved | Image optimization Performance; Stages 09–10 | ARC-123, ARC-122, ARC-121, ARC-057, ARC-058 | Candidate links; semantic review pending |
| SRC-02-ROW-182 | 110 | Amended | Bundle analysis Bundle budgets and analysis. | DOC-031, SEC-004, ARC-122, ARC-121, ARC-057 | Candidate links; semantic review pending |
| SRC-02-ROW-183 | 111 | Preserved | Caching Performance; Stages 09–10 | ARC-123, ARC-122, ARC-121, ARC-057, ARC-058 | Candidate links; semantic review pending |
| SRC-02-ROW-184 | 112 | Preserved | Debounce/throttle Performance; Stages 09–10 | CLT-021, ARC-123, ARC-122, ARC-121, ARC-057 | Candidate links; semantic review pending |
| SRC-02-ROW-185 | 113 | Preserved | Avoid redundant renders Performance; Stages 09–10 | ARC-123, ARC-005, SEC-009, FX-013, AGT-011 | Candidate links; semantic review pending |
| SRC-02-ROW-186 | 114 | Deferred | Performance monitoring External performance monitoring P1; local measurements retained. | ARC-057, QG-002, ARC-122, ARC-121, PRD-003 | Deferred; scope link review pending |
| SRC-02-ROW-187 | 115 | Rejected | Before/after measurements in README Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-188 | 118 | Preserved | Responsive layouts Routing/design/performance; Stages 07–10 | UX-010, UX-006, UX-008, UX-007, UX-005 | Candidate links; semantic review pending |
| SRC-02-ROW-189 | 119 | Preserved | URL filters/sort/page Routing/design/performance; Stages 07–10 | ARC-095, QTE-050, CLT-024, UX-006, PDF-005 | Candidate links; semantic review pending |
| SRC-02-ROW-190 | 120 | Preserved | Restore list state Routing/design/performance; Stages 07–10 | CLT-024, ARC-034, QTE-050, ARC-123, AUT-009 | Candidate links; semantic review pending |
| SRC-02-ROW-191 | 121 | Preserved | Unsaved change guard Routing/design/performance; Stages 07–10 | QTE-040, ARC-123, UX-023, DOC-029, ARC-064 | Candidate links; semantic review pending |
| SRC-02-ROW-192 | 122 | Preserved | Keyboard/focus Routing/design/performance; Stages 07–10 | A11Y-028, A11Y-002, A11Y-015, UX-008, ARC-123 | Candidate links; semantic review pending |
| SRC-02-ROW-193 | 123 | Preserved | Search race handling Routing/design/performance; Stages 07–10 | ARC-123, ARC-034, ARC-055, CLT-020, QTE-045 | Candidate links; semantic review pending |
| SRC-02-ROW-194 | 124 | Preserved | Error boundaries Routing/design/performance; Stages 07–10 | ARC-081, SEC-001, SEC-007, ARC-019, SEC-006 | Candidate links; semantic review pending |
| SRC-02-ROW-195 | 125 | Amended | Server-paginated table Server-side pagination for applicable lists. | DSH-003, ARC-095, ARC-093, ARC-099, A11Y-009 | Candidate links; semantic review pending |
| SRC-02-ROW-196 | 126 | Amended | Data export/import PDF only; no general import/export. | PDF-015, PDF-018, PDF-012, PDF-016, PDF-004 | Candidate links; semantic review pending |
| SRC-02-ROW-197 | 127 | Preserved | Storybook visual states Routing/design/performance; Stages 07–10 | DS-012, UX-018, UX-020, DS-002, UX-019 | Candidate links; semantic review pending |
| SRC-02-ROW-198 | 128 | Preserved | Web Vitals/Lighthouse Routing/design/performance; Stages 07–10 | A11Y-009, ARC-123, ARC-028 | Candidate links; semantic review pending |
| SRC-02-ROW-199 | 131 | Rejected | Native navigation Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-200 | 132 | Rejected | Deep linking Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-201 | 133 | Rejected | Push notifications Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-202 | 134 | Rejected | Local notifications Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-203 | 135 | Rejected | Camera Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-204 | 136 | Rejected | Photo picker Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-205 | 137 | Rejected | Secure mobile storage Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-206 | 138 | Rejected | Biometrics Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-207 | 139 | Rejected | Local storage Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-208 | 140 | Rejected | Network loss/recovery Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-209 | 141 | Rejected | App lifecycle Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-210 | 142 | Rejected | Runtime permissions Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-211 | 143 | Rejected | Keyboard handling Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-212 | 144 | Rejected | Safe areas Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-213 | 145 | Rejected | Haptics Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-214 | 146 | Rejected | Native share Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-215 | 147 | Rejected | Universal/app links Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-216 | 148 | Rejected | Background tasks Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-217 | 149 | Rejected | Offline-first queue/sync Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-218 | 150 | Rejected | Sync conflict resolution Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-219 | 151 | Rejected | Geolocation/maps Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-220 | 152 | Rejected | Large system font accessibility Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-221 | 155 | Preserved | ESLint Deployment/security; Stages 09–10 | AGT-018, SEC-018, CI-003, CI-001, SEC-022 | Candidate links; semantic review pending |
| SRC-02-ROW-222 | 156 | Preserved | Prettier Deployment/security; Stages 09–10 | SEC-018, CI-003, CI-001, SEC-022, SEC-035 | Candidate links; semantic review pending |
| SRC-02-ROW-223 | 157 | Preserved | Strict TS Deployment/security; Stages 09–10 | ARC-010, AGT-017, SEC-018, CI-003, CI-001 | Candidate links; semantic review pending |
| SRC-02-ROW-224 | 158 | Preserved | GitHub Actions Deployment/security; Stages 09–10 | INF-009, NAV-002, CI-015, INF-014, QTE-004 | Candidate links; semantic review pending |
| SRC-02-ROW-225 | 159 | Preserved | PR lint/type/tests Deployment/security; Stages 09–10 | DS-014, CI-005, SEC-025, CI-020, CI-002 | Candidate links; semantic review pending |
| SRC-02-ROW-226 | 160 | Preserved | Build check Deployment/security; Stages 09–10 | REL-004, QTE-014, REL-016, SEC-018, CI-003 | Candidate links; semantic review pending |
| SRC-02-ROW-227 | 161 | Amended | Precommit hooks Husky hooks. | AGT-016, ARC-084, BAK-010, TST-033, AGT-028 | Candidate links; semantic review pending |
| SRC-02-ROW-228 | 162 | Amended | Conventional Commits Conventional Commits. | CI-013, CI-008 | Candidate links; semantic review pending |
| SRC-02-ROW-229 | 163 | Amended | Dependabot/Renovate Dependency automation subject to capability validation. | INF-025, ARC-108, ARC-106, ARC-115, ARC-066 | Candidate links; semantic review pending |
| SRC-02-ROW-230 | 164 | Preserved | Preview deployments Deployment/security; Stages 09–10 | ARC-026, CI-021, ARC-102, ARC-090, UX-015 | Candidate links; semantic review pending |
| SRC-02-ROW-231 | 165 | Rejected | Mobile build checks Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-232 | 166 | Amended | Release workflow Controlled release workflow. | CI-027, REL-024, REL-010, REL-011, REL-014 | Candidate links; semantic review pending |
| SRC-02-ROW-233 | 167 | Preserved | Env example/no secrets Deployment/security; Stages 09–10 | ARC-104, SEC-004 | Reviewed: env template and secret restrictions directly covered |
| SRC-02-ROW-234 | 168 | Deferred | Error monitoring External error monitoring P1; sanitized local diagnostics. | ARC-019, ARC-022, ARC-023, ARC-020, ARC-081 | Deferred; scope link review pending |
| SRC-02-ROW-235 | 169 | Deferred | Analytics Analytics P1; privacy constraints retained. | PRD-003, BAK-016, AUT-017, AUT-016, ARC-106 | Deferred; scope link review pending |
| SRC-02-ROW-236 | 170 | Preserved | Secure tokens/sessions Deployment/security; Stages 09–10 | SEC-018, DS-015, CI-032, SEC-002, CI-003 | Candidate links; semantic review pending |
| SRC-02-ROW-237 | 171 | Preserved | BaaS access rules Deployment/security; Stages 09–10 | PRD-008, SEC-034, SEC-033, SEC-018, CI-003 | Candidate links; semantic review pending |
| SRC-02-ROW-238 | 172 | Preserved | XSS safe output Deployment/security; Stages 09–10 | PDF-006, AUT-014, AGT-003, SEC-018, CI-003 | Candidate links; semantic review pending |
| SRC-02-ROW-239 | 173 | Preserved | Untrusted input handling Deployment/security; Stages 09–10 | CI-031, SEC-006, SEC-008, CI-002, CI-034 | Candidate links; semantic review pending |
| SRC-02-ROW-240 | 176 | Preserved | README overview README/release; Stages 11–12 | ARC-026, REL-024, REL-010, ARC-025, ARC-027 | Candidate links; semantic review pending |
| SRC-02-ROW-241 | 177 | Preserved | Screenshots README/release; Stages 11–12 | REL-024, REL-010, REL-011, NAV-001, UX-024 | Candidate links; semantic review pending |
| SRC-02-ROW-242 | 178 | Preserved | Stack README/release; Stages 11–12 | REL-024, REL-010, REL-011, REL-014, REL-022 | Candidate links; semantic review pending |
| SRC-02-ROW-243 | 179 | Preserved | Architecture/folders README/release; Stages 11–12 | ARC-026, ARC-025, ARC-027, ARC-024, REL-024 | Candidate links; semantic review pending |
| SRC-02-ROW-244 | 180 | Preserved | Feature list README/release; Stages 11–12 | QTE-006, QTE-049, REL-024, REL-010, REL-011 | Candidate links; semantic review pending |
| SRC-02-ROW-245 | 181 | Preserved | Getting started README/release; Stages 11–12 | REL-024, REL-010, REL-011 | Candidate links; semantic review pending |
| SRC-02-ROW-246 | 182 | Preserved | Test instructions README/release; Stages 11–12 | REL-024, REL-010, REL-011, A11Y-002, AGT-030 | Candidate links; semantic review pending |
| SRC-02-ROW-247 | 183 | Preserved | CI/CD description README/release; Stages 11–12 | CI-003, CI-004, CI-005, CI-026, CI-028 | Candidate links; semantic review pending |
| SRC-02-ROW-248 | 184 | Preserved | Decisions/tradeoffs README/release; Stages 11–12 | REL-024, REL-010, REL-011, DOC-013, ARC-029 | Candidate links; semantic review pending |
| SRC-02-ROW-249 | 185 | Preserved | Known limitations README/release; Stages 11–12 | SEC-034, TST-029, TST-010, ARC-056, INF-013 | Candidate links; semantic review pending |
| SRC-02-ROW-250 | 186 | Preserved | Safe demo README/release; Stages 11–12 | DEM-003, DEM-004, DEM-002, DEM-001, DEM-006 | Candidate links; semantic review pending |
| SRC-02-ROW-251 | 187 | Preserved | Public live demo README/release; Stages 11–12 | A11Y-017, ARC-091, PDF-011, NAV-004, ARC-025 | Candidate links; semantic review pending |
| SRC-02-ROW-252 | 188 | Rejected | Mobile video/build Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-253 | 189 | Rejected | GitHub badges Not selected; no P0 obligation. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-254 | 190 | Preserved | English case study README/release; Stages 11–12 | PRD-005, DOC-021, DOC-005, CI-013, REL-024 | Candidate links; semantic review pending |
| SRC-02-ROW-255 | 193 | Rejected | Admin/User roles Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-256 | 194 | Rejected | Realtime sync Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-257 | 195 | Rejected | Optimistic rollback Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-258 | 196 | Rejected | Offline-first/conflicts Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-259 | 197 | Rejected | Virtualization/measurements Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-260 | 198 | Rejected | Complex forms/async validation Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-261 | 199 | Rejected | CSV import/export Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-262 | 200 | Rejected | Change history Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-263 | 201 | Rejected | Feature flags Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-264 | 202 | Preserved | Drag and drop Scope; Stage 02 | UX-007, A11Y-018 | Candidate links; semantic review pending |
| SRC-02-ROW-265 | 203 | Rejected | File upload limits Not allocated to QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-266 | 204 | Amended | Accessibility audit Approved accessibility verification, not a separate portfolio feature. | A11Y-001, A11Y-011, A11Y-010, A11Y-019, A11Y-014 | Candidate links; semantic review pending |
| SRC-02-ROW-267 | 207 | Rejected | Angular Signals Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-268 | 208 | Rejected | NgRx Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-269 | 209 | Rejected | RxJS Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-270 | 210 | Consolidated | React Zustand/Redux Zustand only as justified. | ARC-097, ARC-035, ARC-060, ARC-094, ARC-074 | Candidate links; semantic review pending |
| SRC-02-ROW-271 | 211 | Preserved | TanStack Query Stack/compatibility; Stage 03 | ARC-093, ARC-035, SEC-014, SEC-003, DSH-005 | Candidate links; semantic review pending |
| SRC-02-ROW-272 | 212 | Amended | RTL RTL selected. | TST-025, ARC-060, ARC-094, ARC-097, ARC-074 | Candidate links; semantic review pending |
| SRC-02-ROW-273 | 213 | Rejected | Expo/router Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-274 | 214 | Rejected | RN Zustand/Redux Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-275 | 215 | Rejected | RN Query Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-276 | 216 | Rejected | AsyncStorage/SecureStore Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-277 | 217 | Rejected | Ionic Angular/Capacitor Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-278 | 218 | Rejected | Ionic Signals/RxJS Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-279 | 219 | Amended | Vitest/Playwright Vitest and Playwright selected. | TST-025, REL-013 | Candidate links; semantic review pending |
| SRC-02-ROW-280 | 220 | Rejected | Mobile test stack Outside QuoteBuilder scope. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-281 | 221 | Rejected | Firebase Spark Not selected; no P0 obligation. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-282 | 222 | Amended | Supabase Free Supabase Free candidate; VAL-001 pending. | ARC-110, ARC-051, INF-023, INF-025, ARC-017 | Candidate links; semantic review pending |
| SRC-02-ROW-283 | 223 | Rejected | Appwrite Free Not selected; no P0 obligation. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-284 | 226 | Consolidated | Four small apps Portfolio-wide; one QuoteBuilder app here. | PRD-008 | Candidate links; semantic review pending |
| SRC-02-ROW-285 | 227 | Consolidated | Two web apps Portfolio-wide; React app here. | PRD-008, ARC-060, ARC-094, ARC-097 | Candidate links; semantic review pending |
| SRC-02-ROW-286 | 228 | Rejected | Two mobile apps Mobile apps outside QuoteBuilder. | — | Excluded per register; no active obligation inferred |
| SRC-02-ROW-287 | 229 | Preserved | Distinct scenarios/minimal duplication Portfolio allocation; no duplicate unrelated features. | QTE-044, QTE-010, QTE-042, AGT-026, CLT-019 | Candidate links; semantic review pending |
| SRC-02-ROW-288 | 230 | Preserved | Managed backend only Product/governance; Stages 01–02,10 | INF-024, PRD-006, NAV-004, ARC-051, ARC-017 | Candidate links; semantic review pending |
| SRC-02-ROW-289 | 231 | Amended | Free backend Strict $0 infrastructure. | INF-024, PRD-006, INF-022, INF-025, NAV-004 | Candidate links; semantic review pending |
| SRC-02-ROW-290 | 232 | Preserved | Code quality over feature count Product/governance; Stages 01–02,10 | DSH-006, DSH-009, DSH-007, AGT-034, DSH-008 | Candidate links; semantic review pending |
| SRC-02-ROW-291 | 233 | Preserved | Public GitHub repos Product/governance; Stages 01–02,10 | NAV-002, PRD-004 | Candidate links; semantic review pending |
| SRC-02-ROW-292 | 234 | Consolidated | Shared BaaS across apps REC-02: separate portfolio coordination, no automatic sharing. | PRD-008, PDF-004, CI-003 | Candidate links; semantic review pending |
| SRC-02-ROW-293 | 235 | Rejected | Separate BaaS per app No separate-per-app mandate; REC-02 and max one hosted project. | — | Excluded per register; no active obligation inferred |
