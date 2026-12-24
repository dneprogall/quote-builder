---
id: CONSOLIDATION-REGISTER
title: Source Requirements Consolidation Register
type: governance
status: Draft
scope: QuoteBuilder P0 and explicitly deferred requirements
---
# Source Requirements Consolidation Register

**Workstream:** M00-W1 | **Prepared:** 2026-12-13 | **Baseline:** EB-001 pending

This register records source dispositions, not implementation or verification results. Owner approval of REC-01–08 and authorization to prepare this document are recorded; acceptance of this artifact and EB-001 are separate. Historical source instructions are not execution authorization. References to stages identify approved decision families, not independently audited verbatim transcripts. Canonical target paths are prospective.

## 1. Source inventory
- **SRC-01:** `QuoteBuilder_MVP_Agent_Spec.md`; 196 lines; SHA-256 `b1a924b9d29cf9f77333d4f9e4873629a660d764d3f8b8e13fee309416f104e6`. Local attachment alias: `QuoteBuilder_MVP_Agent_Spec(1).md`.
- **SRC-02:** `Portfolio_Engineering_Requirements_Checklist_v2(1).md`; 235 lines; SHA-256 `92ea69d0f59620b153b92053f93a796abd38c5952999849e1a9e108ffb45bd54`. Local attachment alias: `Portfolio_Engineering_Requirements_Checklist_v2(2).md`.

Both sources were read in full. Source line references below refer to these byte snapshots. Source keys are reconciliation locators, not canonical requirement IDs. Selection checkboxes in SRC-02 are not progress; phase and acceptance checkboxes in SRC-01 are historical execution criteria.

## 2. Disposition rules

Preserved = retained; Consolidated = retained through more specific approved rules; Amended = changed by approved decision; Superseded = replaced; Deferred = outside P0 but retained for later consideration; Rejected = excluded from QuoteBuilder (including nonallocated and unselected items, not a portfolio-wide rejection); Unresolved = insufficient evidence or decision. Compound source lines are split where dispositions differ. No row authorizes implementation. All technical evidence remains pending unless explicitly recorded elsewhere.

## 3. Approved reconciliation decisions

| ID | Owner-approved resolution |
|---|---|
| REC-01 | Archive excluded from P0; no archive schema, action or filter. |
| REC-02 | Shared BaaS is a portfolio coordination requirement; no multi-application architecture or automatic sharing; separate approval before onboarding another app. |
| REC-03 | Preserve toast success/error notifications and trace mutation workflows. |
| REC-04 | HTML document preview and PDF; no separate print feature. |
| REC-05 | Explain browser-local demo persistence, reset and possible storage loss. |
| REC-06 | Preserve meaningful tests for every behavior-bearing unit alongside thresholds. |
| REC-07 | Preserve image optimization in landing/performance requirements. |
| REC-08 | Replace historical progress file with task-index and completion evidence. |

## 4. SRC-01 reconciliation

| Source lines | Disposition | Consolidated requirement / destination | Decision basis |
|---|---|---|---|
| 3 | Amended | Historical draft; English/Russian UI; quality and P0 gates take precedence over speed. Product vision and governance. | Stages 01–02, 11–13 |

SRC-02 lines 3–9: Preserved selection semantics, scope allocation and managed BaaS-only policy (Stages 02, 10); mobile camera/offline obligations remain outside QuoteBuilder.
| 7 | Superseded | Bounded role, task/batch authorization, ADRs, escalation and factual reporting; no automatic execution. | AAR, ACM, TEP, ARS, VRH |
| 10 | Consolidated | Design-system-only UI, tokens, wrapped third-party primitives, documented APIs, tests and stories before use; chart/PDF exceptions; responsive accessibility; no arbitrary feature styling. | Stage 08, DEP20 |
| 11 | Preserved | Test all behavior-bearing exports, hooks, stores, adapters and reusable components; applicable happy/invalid/empty/loading/error/permission cases; exclude trivial types/barrels; meaningful coverage. | Stage 09, REC-06 |
| 12 | Amended | Test-first RED/GREEN/refactor, targeted then integration and mandatory gates; never disable failing tests. | TDD1–9, TEP6–12 |
| 13 | Consolidated | Supabase only; no custom server/API/business endpoints; SQL migrations, setup, RLS, no client service role; $0 and max one hosted project. | Stages 03–05, 10 |
| 14 | Preserved | P0 only before release; P1 deferred; OUT requires scope change. | Stage 02 |
| 15 | Amended | No secrets, unsafe HTML or cross-owner access; RLS on owned tables; mandatory real local separate-user tests. | Stages 05, 09, ARS8–10 |
| 16 | Consolidated | Real authenticated CRUD; isolated seeded local demo, no production writes. | VSI36–40 |
| 17 | Superseded | Task-index authoritative; task reports, evidence and milestone review; source selection is not progress. | FIP-R3, REC-08 |
| 21,25 | Preserved | Responsive freelancer/small-business quotation workflow, safe public demo, deterministic calculations, mobile/desktop and privacy. | Stages 01–02 |
| 23 | Amended | Primary flow retained except archive excluded; saved preview/PDF, edit/duplicate/delete. | REC-01, VSI26–30 |
| 30 | Consolidated | Email/password signup/signin/out, protected routes, session restore and cleanup; secure password change P0 subject to VAL-006. | VSI4–9 |
| 31 | Amended | Editable display/business profile; business name/email required for PDF only; business phone/address optional. | Stages 05–06, VSI6 |
| 32 | Consolidated | Light/dark default light, EN/RU default EN, no system theme, account preferences, default USD and tax 0. | Stages 06–08 |
| 33 | Preserved | Loading, invalid credentials, unauthorized/expired session, retry states. | VSI4, Stage 08 |
| 36 | Amended | Six KPIs including paid count and quoted monetary total excluding rejected/paid; profile-currency approximate FX, recent five, period filter. | Stage 06, VSI32–35 |
| 37 | Amended | Status donut and monthly chart; meaningful empty states, DS wrapper. | VSI34 |
| 38 | Preserved | Create quote CTA. | Stage 08 |
| 41 | Amended | Client CRUD; name and email required, company/phone/address optional; UUID owner/version/timestamps. | Stages 05–06 |
| 42 | Consolidated | Debounce 300 ms, sort, page 20, URL state, confirm deletion, referenced client FK restrict. | VSI10–13 |
| 43 | Preserved | Client details and related quotes. | VSI13, INT04 |
| 46 | Consolidated | Quote search number/title/client, filters status/client/currency, sorting number/client/issue/created/total only single currency, server pagination and URL restoration. | VSI21, Stage 07 |
| 47 | Amended | Create/edit/duplicate/view/delete; Draft/Sent/Accepted/Rejected/Paid, manual transitions, no email delivery. | Stage 06, VSI26 |
| 48 | Amended | Unique editable number, optional title/expiry/notes, client, issue date, currency, 1–50 items, line percent discounts, quote discount none/percent/fixed, tax and status. | Stages 05–06 |
| 49 | Consolidated | Accessible mouse/touch/keyboard drag and drop plus move controls, stable IDs and order. | VSI24 |
| 50 | Consolidated | Immediate derived totals, atomic save, OCC, preserve newer edits, dirty navigation/unload guard, inline validation. | VSI18,22,25 |
| 51 | Consolidated | Saved quote document model with live business/client, HTML preview and client PDF; A4, EN/RU, selectable Cyrillic, pagination, repeated headers, demo disclaimer; no upload; Save & Export. | VSI28–31, REC-04 |
| 52 | Preserved | Confirm destructive actions, success/error toast, empty/loading/error/retry. | REC-03, Stage 08 |
| 55 | Amended | Public Try Demo, isolated versioned localStorage, fictional seed, reset and storage-loss explanation, no shared writable account or prod dependency. | VSI36–40, REC-05 |
| 56 | Preserved | Public deployment and synthetic screenshots. | M11, FIRP19 |
| 59 | Preserved | decimal.js, no direct JS floating-point money arithmetic. | Stage 06 |
| 60 | Consolidated | Exact decimal strings and NUMERIC; USD/EUR/GBP/CAD/AUD/CHF/TRY/AED 2, JPY 0, KWD 3; lossless transport validation. | VSI16–17, SPK08 |
| 61 | Amended | HALF_UP round line gross and discount, sum line nets, quote discount, tax then total; consistent UI/persistence/PDF. | Stage 06, VSI14–15 |
| 62 | Consolidated | Quantity .001–999999, scale 3; unit price 0–999999999, currency scale; percent 0–100 scale 2; fixed discount ≤ subtotal; nonnegative totals; required client/currency/date/items; expiry ≥ issue. | Stages 05–06 |
| 63 | Amended | No quote conversion; currency change warns and rounds/revalidates; dashboard approximate FX with no partial misleading total; no PDF FX. | VSI33–35 |
| 64 | Consolidated | Owner-unique editable QT-0001 sequence, atomic counter, graceful collisions; not gapless. | VSI16–20 |
| 65 | Preserved | Explicit manual status changes, no pretend sending. | Stage 06 |
| 68 | Deferred | Templates, richer client fields, branding, catalog, advanced dashboard and shortcuts. | Stage 02 |
| 71 | Rejected | Email sending integration, payments, invoices, tax guarantees, inventory, collaboration, teams, admin roles, realtime, uploads, CSV, audit log, offline-first sync, AI, complex permissions, accounting, mobile app; account email flows separately P1. | Stage 02, Stage 10 |
| 75 | Preserved | React, strict TS, Vite, React Router. | Stage 03 |
| 76–77 | Amended | Feature-first clean boundaries, app/features/shared/infrastructure; shared UI, lib, i18n/config; ports and adapters; final paths in architecture docs. | Stage 04 |
| 78 | Consolidated | TanStack Query server state, cancellation/stale response handling, Zustand only small UI state as justified; no duplicated query state. | Stage 04, VSI41 |
| 79 | Amended | Supabase and provider-neutral ports; versioned persistent demo instead of memory-only. | VSI3,36–39 |
| 80 | Preserved | RHF, Zod, shared domain validation and DB constraints. | Stages 03–06 |
| 81 | Consolidated | decimal.js, date utility only if needed, candidate react-pdf renderer subject to SPK10. | Stage 03, VSI29 |
| 82 | Preserved | Vitest, RTL, user-event, MSW/repository mocks, Playwright, Storybook. | Stage 09 |
| 83 | Consolidated | ESLint, Prettier, GitHub Actions, env example; no sensitive telemetry data. | Stages 09–10 |
| 83 | Deferred | External monitoring and analytics P1; privacy and consent constraints retained. | Stage 10 |
| 84 | Consolidated | Lazy routes/heavy features, code splitting, measured optimization and Lighthouse. | Stage 10 |
| 87 | Amended | Profile owner PK, business/contact/defaults/preferences, OCC; final model in domain/data specs. | Stages 05–06 |
| 88 | Amended | Client required email, optional other fields, version and ownership. | Stages 05–06 |
| 89 | Amended | Quote title, Paid status, version, persisted totals and exact fields; final model in domain/data specs. | Stages 05–06 |
| 90 | Amended | Line ID, position, description, quantity, unit price, percent discount and parent ownership. | Stages 05–06 |
| 91 | Consolidated | Persist required totals for list/dashboard; shared frontend authoritative calculation, DB structural validation; residual trust risk. | Stages 05–06 |
| 92–93 | Consolidated | Owner-scoped RLS, composite owner/client FK restrict, child parent ownership, cascade items, atomic RPC, no direct unauthorized writes, constraints/indexes. | Stage 05, VSI16–20 |
| 97,99 | Consolidated | Foundational DS before use; incremental tokens including semantic colors/type/spacing/radius/shadow/breakpoints/motion where used. | DEP20, Stage 08 |
| 101 | Preserved | Component catalog: Button, IconButton, Text, Heading, Link, Card, Badge, TextField, Textarea, Select, Checkbox, DateField, NumberField, FormField, Dialog/ConfirmDialog, Toast, Tabs, Table/DataList, Pagination, SearchField, FilterControls, Skeleton, EmptyState, ErrorState, Spinner, AppShell, PageHeader, KpiCard, ChartContainer, LineItemRow, MoneyDisplay; implement as needed before use, not mandatory unused primitives. | Stage 08 |
| 103 | Consolidated | Relevant variants/states, keyboard/labels/screen reader, behavioral tests/stories, wrapped primitives, feature compositions and reuse promotion. | Stage 08 |
| 105 | Consolidated | Review changed features for styling/native controls/direct headless imports/duplicate primitives; architecture checks and owner review. | DEP12, TEP13 |
| 109–111 | Preserved | Unit math/format/validation/URL/selectors/actions/hooks/mappers/errors/i18n; interactive component tests; mocked auth/CRUD/editor/URL/demo integration. | Stage 09 |
| 112 | Consolidated | Real browser primary journey incl reorder/PDF/delete/signout, separate demo smoke, synthetic isolated test data. | Stage 09, M10 |
| 113 | Amended | Real local Supabase A/B/anon RLS tests, not mocks or manual-only substitute. | Stage 09 |
| 114 | Amended | Actual PDF artifact/content and golden model verification, Cyrillic and multipage scenarios. | VSI29–31 |
| 115 | Amended | Line/branch reports; finance branch 95%, domain/application/URL/mappers/FX/demo/PDF model 90%, shared utilities 85%; no universal UI/global 100%. | Stage 09 |
| 116 | Preserved | Outcome-based tests, no whole-page snapshot as sole assertion. | TDD9, ARS5 |
| 121–124 | Superseded | M00 baseline then M01 foundation; router in M02; pinned lockfile, lint/type/test/build, README/env, boundaries/CI, ADRs/tracker and setup blockers. | IP3–6, FIP-R3 |
| 127–130 | Consolidated | M02 DS/theme/shell/nav, tested stories and accessible responsive primitives before feature use. | IP6, DEP20 |
| 133–136 | Superseded | Incremental domain/data per slice; M02 Query/errors, M03–05 contracts/schema/RLS, M05 independent finance tests before editor. | IP6–9 |
| 139–142 | Consolidated | M02 i18n/theme foundations, M03 auth/profile/preferences, tests and guards. | VSI4–9 |
| 145–147 | Consolidated | M04 client CRUD and tests, referenced deletion and related quotes completed M05–06. | VSI10–13 |
| 150–153 | Superseded | M05 finance/persistence, M06 editor/list, M07 preview/PDF; mobile/desktop and all listed checks preserved. | IP9–11 |
| 156–159 | Superseded | M08 dashboard/FX, demo incrementally M02–09; public no-credentials workflow. | IP12–13 |
| 162–163 | Consolidated | Continuous E2E/RLS/a11y/performance; M10 full system verification. | IP14, VSI42 |
| 164 | Amended | Demo-only previews, controlled M11 deployment; telemetry deferred P1. | Stage 10 |
| 165–166 | Consolidated | README/setup/architecture/decisions/limitations/screenshots/testing/CI/demo/case study; all P0 and secure green release. | FIRP14–20 |
| 170 | Preserved | Real authenticated persistence; M03–06. | IP7–10 |
| 171 | Preserved | DS-only screens and Storybook; M02–10. | DEP20 |
| 172 | Preserved | Behavioral tests and coverage; M01–10. | REC-06 |
| 173 | Consolidated | Decimal math and preview/PDF parity; M05–07. | VSI14–31 |
| 174 | Consolidated | Guards and RLS isolation; M03–06. | VSI4–20 |
| 175 | Consolidated | EN/RU, themes, responsive and accessibility; M02–10. | Stages 08–09 |
| 176 | Preserved | Search/debounce/filter/sort/page/URL; M04–06. | VSI12,21 |
| 177 | Preserved | Loading/empty/error/retry/invalid/confirm; M02–09. | Stage 08 |
| 178 | Preserved | Safe isolated demo; M02–09. | VSI36–40 |
| 179 | Preserved | CI and Playwright primary flow; M01–10. | DEP16 |
| 180 | Preserved | README/screenshots/architecture/tradeoffs/limitations/English case study; M00–11. | FIRP19–20 |
| 181 | Preserved | Public secure deployment, no critical errors or unauthorized access; M11. | FIRP14–18 |
| 185–188 | Consolidated | Checklist applies selected ALL/WEB and React preferences; only allocated ONE drag/drop. | Stage 02 |
| 189 | Preserved | Explicit PDF exception. | Stage 02 |
| 190–191 | Preserved | Mobile and nonallocated options excluded; four apps portfolio-wide. | REC-02 |
| 192 | Superseded | Selection not progress; task-index replaces original progress file. | REC-08 |
| 196 | Superseded | Historical prompt not executable; AGENTS.md, EB-001, explicit authorization and task readiness required. | FAIR-R2–3, TEP1–2 |

## 5. SRC-02 checklist reconciliation

Every checkbox is mapped individually below. English descriptions are translations or concise paraphrases; original selection and scope remain visible.

### Section 1

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 12 | Checked / ALL | Light/dark themes | Preserved | Product/feature specs; Stages 02,06–08 |
| 13 | Unchecked / ALL | System theme | Rejected | No system theme. |
| 14 | Checked / ALL | Two languages without restart | Preserved | Product/feature specs; Stages 02,06–08 |
| 15 | Checked / ALL | Signup/signin/signout | Preserved | Product/feature specs; Stages 02,06–08 |
| 16 | Unchecked / ALL | Password recovery | Deferred | P1 recovery; no SMTP in P0. |
| 17 | Checked / ALL | Protected routes | Preserved | Product/feature specs; Stages 02,06–08 |
| 18 | Checked / ALL | Dashboard KPIs | Preserved | Product/feature specs; Stages 02,06–08 |
| 19 | Checked / ALL | CRUD | Preserved | Product/feature specs; Stages 02,06–08 |
| 20 | Checked / ALL | Charts | Preserved | Product/feature specs; Stages 02,06–08 |
| 21 | Checked / ALL | Profile | Preserved | Product/feature specs; Stages 02,06–08 |
| 22 | Checked / ALL | Settings | Preserved | Product/feature specs; Stages 02,06–08 |
| 23 | Checked / ALL | Debounced search | Preserved | Product/feature specs; Stages 02,06–08 |
| 24 | Checked / ALL | Multi-field filters | Preserved | Product/feature specs; Stages 02,06–08 |
| 25 | Checked / ALL | Sorting | Preserved | Product/feature specs; Stages 02,06–08 |
| 26 | Checked / ALL | Pagination or infinite scroll | Preserved | Product/feature specs; Stages 02,06–08 |
| 27 | Checked / ALL | Forms and validation | Preserved | Product/feature specs; Stages 02,06–08 |
| 28 | Unchecked / ONE | File/avatar/document upload | Rejected | Not allocated to QuoteBuilder. |
| 29 | Checked / ALL | Toast/snackbar notifications | Preserved | Product/feature specs; Stages 02,06–08 |
| 30 | Checked / ALL | Destructive confirmation | Preserved | Product/feature specs; Stages 02,06–08 |
| 31 | Unchecked / ONE | Bulk actions | Rejected | Not allocated to QuoteBuilder. |
| 32 | Unchecked / ONE | CSV/PDF export | Amended | PDF P0 exception; CSV excluded. |
| 33 | Unchecked / ONE | CSV import | Rejected | Not allocated to QuoteBuilder. |
| 34 | Unchecked / ONE | Realtime updates | Rejected | Not allocated to QuoteBuilder. |
| 35 | Unchecked / ONE | Admin/User roles | Rejected | Not allocated to QuoteBuilder. |
| 36 | Unchecked / ONE | Activity log | Rejected | Not allocated to QuoteBuilder. |

### Section 2

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 39 | Checked / ALL | Strict TypeScript/minimal any | Preserved | Architecture; Stages 03–04 |
| 40 | Checked / ALL | Feature modules | Preserved | Architecture; Stages 03–04 |
| 41 | Checked / ALL | Container/presentational separation | Preserved | Architecture; Stages 03–04 |
| 42 | Checked / ALL | Design system/reuse | Preserved | Architecture; Stages 03–04 |
| 43 | Checked / ALL | Client state | Preserved | Architecture; Stages 03–04 |
| 44 | Checked / ALL | Separate server/UI state | Preserved | Architecture; Stages 03–04 |
| 45 | Checked / ALL | Reusable hooks/services | Preserved | Architecture; Stages 03–04 |
| 46 | Unchecked / ONE | Dependency injection/interfaces | Amended | Explicit ports/adapters and composition; no DI container. |
| 47 | Checked / ALL | BaaS adapters | Preserved | Architecture; Stages 03–04 |
| 48 | Checked / ALL | Central error handling | Preserved | Architecture; Stages 03–04 |
| 49 | Checked / ALL | Lazy loading | Preserved | Architecture; Stages 03–04 |
| 50 | Checked / ALL | Auth boundaries | Preserved | Architecture; Stages 03–04 |
| 51 | Checked / ALL | Environment configuration/example | Preserved | Architecture; Stages 03–04 |
| 52 | Checked / ALL | Shared utilities | Preserved | Architecture; Stages 03–04 |
| 53 | Unchecked / ONE | Feature flags | Rejected | Not allocated to QuoteBuilder. |
| 54 | Unchecked / ONE | ADRs | Amended | Accepted ADRs required. |

### Section 3

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 57 | Checked / ALL | Design tokens | Preserved | Design; Stage 08 |
| 58 | Checked / ALL | Token themes | Preserved | Design; Stage 08 |
| 59 | Checked / ALL | Clear component hierarchy | Preserved | Design; Stage 08 |
| 60 | Checked / ALL | Reusable controls/dialogs | Preserved | Design; Stage 08 |
| 61 | Checked / ALL | Variants/sizes/states | Preserved | Design; Stage 08 |
| 62 | Checked / ALL | Loading/skeleton | Preserved | Design; Stage 08 |
| 63 | Checked / ALL | Empty states | Preserved | Design; Stage 08 |
| 64 | Checked / ALL | Error/retry | Preserved | Design; Stage 08 |
| 65 | Checked / ALL | Inline validation | Preserved | Design; Stage 08 |
| 66 | Checked / ALL | Accessibility | Preserved | Design; Stage 08 |
| 67 | Unchecked / ALL | Animations/microinteractions | Rejected | Not selected; no P0 obligation. |
| 68 | Unchecked / ONE | Optimistic UI | Rejected | Not allocated to QuoteBuilder. |
| 69 | Checked / ALL | Storybook | Preserved | Design; Stage 08 |
| 70 | Unchecked / ONE | Virtualized lists | Rejected | Not allocated to QuoteBuilder. |
| 71 | Checked / ONE | Drag and drop | Preserved | Design; Stage 08 |

### Section 4

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 74 | Checked / ALL | Managed BaaS only | Preserved | Data/integrations; Stages 05–06 |
| 75 | Checked / ALL | BaaS auth | Preserved | Data/integrations; Stages 05–06 |
| 76 | Checked / ALL | Cloud database | Preserved | Data/integrations; Stages 05–06 |
| 77 | Checked / ALL | Real CRUD | Preserved | Data/integrations; Stages 05–06 |
| 78 | Checked / ALL | BaaS access rules | Preserved | Data/integrations; Stages 05–06 |
| 79 | Unchecked / ONE | File storage | Rejected | Not allocated to QuoteBuilder. |
| 80 | Unchecked / ONE | Realtime subscriptions | Rejected | Not allocated to QuoteBuilder. |
| 81 | Checked / ALL | Query pagination | Preserved | Data/integrations; Stages 05–06 |
| 82 | Checked / ALL | Network/auth/permission errors | Preserved | Data/integrations; Stages 05–06 |
| 83 | Checked / ALL | Cancel/ignore stale requests | Preserved | Data/integrations; Stages 05–06 |
| 84 | Unchecked / ALL | Limited retries | Amended | Limited read retries; no unsafe mutation retries. |
| 85 | Unchecked / ONE | Optimistic rollback | Rejected | Not allocated to QuoteBuilder. |
| 86 | Checked / ALL | Server cache | Preserved | Data/integrations; Stages 05–06 |
| 87 | Checked / MOBILE | Mobile offline access | Rejected | Outside QuoteBuilder scope. |
| 88 | Checked / ALL | Client and BaaS validation | Preserved | Data/integrations; Stages 05–06 |
| 89 | Unchecked / ONE | Local data versioning/migrations | Amended | Versioned demo storage; no production offline sync. |
| 90 | Checked / ALL | Safe demo data | Preserved | Data/integrations; Stages 05–06 |

### Section 5

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 93 | Checked / ALL | Unit tests | Preserved | Testing; Stage 09 |
| 94 | Checked / ALL | Component tests | Preserved | Testing; Stage 09 |
| 95 | Checked / ALL | Integration tests | Preserved | Testing; Stage 09 |
| 96 | Checked / ALL | E2E primary journey | Preserved | Testing; Stage 09 |
| 97 | Checked / ALL | BaaS/API mocks | Preserved | Testing; Stage 09 |
| 98 | Unchecked / WEB | Visual regression | Amended | Risk-based visual verification and approved baselines. |
| 99 | Unchecked / ALL | Automated accessibility | Amended | Automated axe and manual accessibility. |
| 100 | Unchecked / ONE | Performance regression tests | Consolidated | Performance budgets and release measurements; no separate regression framework mandated. |
| 101 | Checked / ALL | Coverage reports | Preserved | Testing; Stage 09 |
| 102 | Checked / ALL | Error/empty/validation tests | Preserved | Testing; Stage 09 |

### Section 6

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 105 | Checked / ALL | Lazy loading | Preserved | Performance; Stages 09–10 |
| 106 | Checked / WEB | Code splitting | Preserved | Performance; Stages 09–10 |
| 107 | Unchecked / ALL | Measured memoization | Consolidated | Measure before optimizing; no speculative memoization. |
| 108 | Unchecked / ONE | Virtualization | Rejected | Not allocated to QuoteBuilder. |
| 109 | Checked / ALL | Image optimization | Preserved | Performance; Stages 09–10 |
| 110 | Unchecked / WEB | Bundle analysis | Amended | Bundle budgets and analysis. |
| 111 | Checked / ALL | Caching | Preserved | Performance; Stages 09–10 |
| 112 | Checked / ALL | Debounce/throttle | Preserved | Performance; Stages 09–10 |
| 113 | Checked / ALL | Avoid redundant renders | Preserved | Performance; Stages 09–10 |
| 114 | Unchecked / ALL | Performance monitoring | Deferred | External performance monitoring P1; local measurements retained. |
| 115 | Unchecked / ONE | Before/after measurements in README | Rejected | Not allocated to QuoteBuilder. |

### Section 7

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 118 | Checked / WEB | Responsive layouts | Preserved | Routing/design/performance; Stages 07–10 |
| 119 | Checked / WEB | URL filters/sort/page | Preserved | Routing/design/performance; Stages 07–10 |
| 120 | Checked / WEB | Restore list state | Preserved | Routing/design/performance; Stages 07–10 |
| 121 | Checked / WEB | Unsaved change guard | Preserved | Routing/design/performance; Stages 07–10 |
| 122 | Checked / WEB | Keyboard/focus | Preserved | Routing/design/performance; Stages 07–10 |
| 123 | Checked / WEB | Search race handling | Preserved | Routing/design/performance; Stages 07–10 |
| 124 | Checked / WEB | Error boundaries | Preserved | Routing/design/performance; Stages 07–10 |
| 125 | Unchecked / WEB | Server-paginated table | Amended | Server-side pagination for applicable lists. |
| 126 | Unchecked / WEB | Data export/import | Amended | PDF only; no general import/export. |
| 127 | Checked / WEB | Storybook visual states | Preserved | Routing/design/performance; Stages 07–10 |
| 128 | Checked / WEB | Web Vitals/Lighthouse | Preserved | Routing/design/performance; Stages 07–10 |

### Section 8

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 131 | Checked / MOBILE | Native navigation | Rejected | Outside QuoteBuilder scope. |
| 132 | Unchecked / MOBILE | Deep linking | Rejected | Outside QuoteBuilder scope. |
| 133 | Unchecked / MOBILE | Push notifications | Rejected | Outside QuoteBuilder scope. |
| 134 | Checked / MOBILE | Local notifications | Rejected | Outside QuoteBuilder scope. |
| 135 | Checked / MOBILE | Camera | Rejected | Outside QuoteBuilder scope. |
| 136 | Unchecked / MOBILE | Photo picker | Rejected | Outside QuoteBuilder scope. |
| 137 | Checked / MOBILE | Secure mobile storage | Rejected | Outside QuoteBuilder scope. |
| 138 | Checked / MOBILE | Biometrics | Rejected | Outside QuoteBuilder scope. |
| 139 | Checked / MOBILE | Local storage | Rejected | Outside QuoteBuilder scope. |
| 140 | Checked / MOBILE | Network loss/recovery | Rejected | Outside QuoteBuilder scope. |
| 141 | Checked / MOBILE | App lifecycle | Rejected | Outside QuoteBuilder scope. |
| 142 | Checked / MOBILE | Runtime permissions | Rejected | Outside QuoteBuilder scope. |
| 143 | Checked / MOBILE | Keyboard handling | Rejected | Outside QuoteBuilder scope. |
| 144 | Checked / MOBILE | Safe areas | Rejected | Outside QuoteBuilder scope. |
| 145 | Checked / MOBILE | Haptics | Rejected | Outside QuoteBuilder scope. |
| 146 | Checked / MOBILE | Native share | Rejected | Outside QuoteBuilder scope. |
| 147 | Unchecked / MOBILE | Universal/app links | Rejected | Outside QuoteBuilder scope. |
| 148 | Unchecked / ONE | Background tasks | Rejected | Outside QuoteBuilder scope. |
| 149 | Checked / ONE | Offline-first queue/sync | Rejected | Outside QuoteBuilder scope. |
| 150 | Checked / ONE | Sync conflict resolution | Rejected | Outside QuoteBuilder scope. |
| 151 | Unchecked / ONE | Geolocation/maps | Rejected | Outside QuoteBuilder scope. |
| 152 | Checked / MOBILE | Large system font accessibility | Rejected | Outside QuoteBuilder scope. |

### Section 9

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 155 | Checked / ALL | ESLint | Preserved | Deployment/security; Stages 09–10 |
| 156 | Checked / ALL | Prettier | Preserved | Deployment/security; Stages 09–10 |
| 157 | Checked / ALL | Strict TS | Preserved | Deployment/security; Stages 09–10 |
| 158 | Checked / ALL | GitHub Actions | Preserved | Deployment/security; Stages 09–10 |
| 159 | Checked / ALL | PR lint/type/tests | Preserved | Deployment/security; Stages 09–10 |
| 160 | Checked / ALL | Build check | Preserved | Deployment/security; Stages 09–10 |
| 161 | Unchecked / ALL | Precommit hooks | Amended | Husky hooks. |
| 162 | Unchecked / ALL | Conventional Commits | Amended | Conventional Commits. |
| 163 | Unchecked / ALL | Dependabot/Renovate | Amended | Dependency automation subject to capability validation. |
| 164 | Checked / WEB | Preview deployments | Preserved | Deployment/security; Stages 09–10 |
| 165 | Unchecked / MOBILE | Mobile build checks | Rejected | Outside QuoteBuilder scope. |
| 166 | Unchecked / ALL | Release workflow | Amended | Controlled release workflow. |
| 167 | Checked / ALL | Env example/no secrets | Preserved | Deployment/security; Stages 09–10 |
| 168 | Checked / ALL | Error monitoring | Deferred | External error monitoring P1; sanitized local diagnostics. |
| 169 | Checked / ALL | Analytics | Deferred | Analytics P1; privacy constraints retained. |
| 170 | Checked / ALL | Secure tokens/sessions | Preserved | Deployment/security; Stages 09–10 |
| 171 | Checked / ALL | BaaS access rules | Preserved | Deployment/security; Stages 09–10 |
| 172 | Checked / WEB | XSS safe output | Preserved | Deployment/security; Stages 09–10 |
| 173 | Checked / ALL | Untrusted input handling | Preserved | Deployment/security; Stages 09–10 |

### Section 10

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 176 | Checked / ALL | README overview | Preserved | README/release; Stages 11–12 |
| 177 | Checked / ALL | Screenshots | Preserved | README/release; Stages 11–12 |
| 178 | Checked / ALL | Stack | Preserved | README/release; Stages 11–12 |
| 179 | Checked / ALL | Architecture/folders | Preserved | README/release; Stages 11–12 |
| 180 | Checked / ALL | Feature list | Preserved | README/release; Stages 11–12 |
| 181 | Checked / ALL | Getting started | Preserved | README/release; Stages 11–12 |
| 182 | Checked / ALL | Test instructions | Preserved | README/release; Stages 11–12 |
| 183 | Checked / ALL | CI/CD description | Preserved | README/release; Stages 11–12 |
| 184 | Checked / ALL | Decisions/tradeoffs | Preserved | README/release; Stages 11–12 |
| 185 | Checked / ALL | Known limitations | Preserved | README/release; Stages 11–12 |
| 186 | Checked / ALL | Safe demo | Preserved | README/release; Stages 11–12 |
| 187 | Checked / WEB | Public live demo | Preserved | README/release; Stages 11–12 |
| 188 | Unchecked / MOBILE | Mobile video/build | Rejected | Outside QuoteBuilder scope. |
| 189 | Unchecked / ALL | GitHub badges | Rejected | Not selected; no P0 obligation. |
| 190 | Checked / ALL | English case study | Preserved | README/release; Stages 11–12 |

### Section 11

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 193 | Checked / ONE | Admin/User roles | Rejected | Not allocated to QuoteBuilder. |
| 194 | Unchecked / ONE | Realtime sync | Rejected | Not allocated to QuoteBuilder. |
| 195 | Checked / ONE | Optimistic rollback | Rejected | Not allocated to QuoteBuilder. |
| 196 | Checked / ONE | Offline-first/conflicts | Rejected | Not allocated to QuoteBuilder. |
| 197 | Unchecked / ONE | Virtualization/measurements | Rejected | Not allocated to QuoteBuilder. |
| 198 | Unchecked / ONE | Complex forms/async validation | Rejected | Not allocated to QuoteBuilder. |
| 199 | Unchecked / ONE | CSV import/export | Rejected | Not allocated to QuoteBuilder. |
| 200 | Unchecked / ONE | Change history | Rejected | Not allocated to QuoteBuilder. |
| 201 | Unchecked / ONE | Feature flags | Rejected | Not allocated to QuoteBuilder. |
| 202 | Checked / ONE | Drag and drop | Preserved | Scope; Stage 02 |
| 203 | Unchecked / ONE | File upload limits | Rejected | Not allocated to QuoteBuilder. |
| 204 | Unchecked / ONE | Accessibility audit | Amended | Approved accessibility verification, not a separate portfolio feature. |

### Section 12

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 207 | Checked / Angular | Angular Signals | Rejected | Outside QuoteBuilder scope. |
| 208 | Checked / Angular | NgRx | Rejected | Outside QuoteBuilder scope. |
| 209 | Checked / Angular | RxJS | Rejected | Outside QuoteBuilder scope. |
| 210 | Checked / React | React Zustand/Redux | Consolidated | Zustand only as justified. |
| 211 | Checked / React | TanStack Query | Preserved | Stack/compatibility; Stage 03 |
| 212 | Unchecked / React | RTL | Amended | RTL selected. |
| 213 | Checked / React Native | Expo/router | Rejected | Outside QuoteBuilder scope. |
| 214 | Checked / React Native | RN Zustand/Redux | Rejected | Outside QuoteBuilder scope. |
| 215 | Checked / React Native | RN Query | Rejected | Outside QuoteBuilder scope. |
| 216 | Checked / React Native | AsyncStorage/SecureStore | Rejected | Outside QuoteBuilder scope. |
| 217 | Checked / Ionic | Ionic Angular/Capacitor | Rejected | Outside QuoteBuilder scope. |
| 218 | Checked / Ionic | Ionic Signals/RxJS | Rejected | Outside QuoteBuilder scope. |
| 219 | Unchecked / Web | Vitest/Playwright | Amended | Vitest and Playwright selected. |
| 220 | Unchecked / Mobile | Mobile test stack | Rejected | Outside QuoteBuilder scope. |
| 221 | Unchecked / Backend | Firebase Spark | Rejected | Not selected; no P0 obligation. |
| 222 | Unchecked / Backend | Supabase Free | Amended | Supabase Free candidate; VAL-001 pending. |
| 223 | Unchecked / Backend | Appwrite Free | Rejected | Not selected; no P0 obligation. |

### Section 13

| Line | Selection / scope | Original requirement (EN) | Disposition | Destination / treatment |
|---|---|---|---|---|
| 226 | Checked / Portfolio | Four small apps | Consolidated | Portfolio-wide; one QuoteBuilder app here. |
| 227 | Checked / Portfolio | Two web apps | Consolidated | Portfolio-wide; React app here. |
| 228 | Checked / Portfolio | Two mobile apps | Rejected | Mobile apps outside QuoteBuilder. |
| 229 | Checked / Portfolio | Distinct scenarios/minimal duplication | Preserved | Portfolio allocation; no duplicate unrelated features. |
| 230 | Checked / Portfolio | Managed backend only | Preserved | Product/governance; Stages 01–02,10 |
| 231 | Checked / Portfolio | Free backend | Amended | Strict $0 infrastructure. |
| 232 | Checked / Portfolio | Code quality over feature count | Preserved | Product/governance; Stages 01–02,10 |
| 233 | Checked / Portfolio | Public GitHub repos | Preserved | Product/governance; Stages 01–02,10 |
| 234 | Checked / Portfolio | Shared BaaS across apps | Consolidated | REC-02: separate portfolio coordination, no automatic sharing. |
| 235 | Unchecked / Portfolio | Separate BaaS per app | Rejected | No separate-per-app mandate; REC-02 and max one hosted project. |

## 6. Approved additions and amendments not fully expressed in the sources

| Decision family | Consolidated target |
|---|---|
| Stages 01–02 | P0/P1/OUT boundaries; secure password change P0; verification/recovery/change email/delete account P1; signup warning; no critical data. |
| Stages 03–04 | Pinned Node/pnpm and dependencies, feature-first clean boundaries, mode-aware composition, validated config, isolated Query clients, RHF form ownership, URL list state, no private query persistence. |
| Stages 05–06 | Owner-scoped UUID models, OCC, atomic quote save RPC, raw precision checks, immutable migrations, generated types, exact decimal transport, frontend calculation trust limitation, dashboard server aggregates. |
| Stages 06–08 | Ten currencies, FX all 90 directed pairs subject to validation, 24h cache/last success, no misleading partial totals; duplicate resets status/date/expiry; EN/RU PDF, demo disclaimer each page; responsive and accessible design. |
| Stages 07–08 | Public routes and isolated /app and /demo trees, safe returnTo, dirty guards, modal/fullscreen forms, four visual concepts pending. |
| Stage 09 | Independent goldens, TDD1–9, protected tests, real RLS/RPC/OCC tests, shared adapter contracts, coverage gates, browser matrix, artifact inspection. |
| Stage 10 | Cloudflare Pages Free Direct Upload, one hosted Supabase maximum, local Docker, no paid domain/SMTP, preview demo only, controlled deploy/rollback, manual encrypted local backups, no fixed RPO/RTO P0, sanitized logs, external telemetry P1. |
| Stage 11 | Canonical English documentation, accepted ADRs, traceability, change control, EB-001, historical source preservation. |
| Stage 12 | M00–M11 roadmap, stable TASK-NNNN IDs, DAG, task-index sole status, DoR/DoD, task vs merge vs milestone acceptance, progressive elaboration. |
| Stage 13 | Root AGENTS.md, role-based agents, A1–A3 authorization, context manifest, preflight, test integrity, stop conditions, evidence and handoff, M00 bootstrap and dry run. |

These are decision-family mappings, not a substitute for the detailed normative specifications or a complete atomic inventory of all later decisions. Vercel-to-Cloudflare and backup policy changes belong to historical decision reconciliation, not a claim that either original file specified Vercel or a backup schedule.

## 7. Open validations and review items

| ID | Subject | Status |
|---|---|---|
| VAL-001 | Supabase Free eligibility | Pending |
| VAL-002 | Cloudflare Free eligibility | Pending |
| VAL-003 | GitHub Free controls | Pending |
| VAL-004 | FX all 90 directed pairs | Pending |
| VAL-005 | Runtime/dependency compatibility | Pending |
| VAL-006 | Secure password change without email OTP | Pending |
| VAL-007 | SPA deep links and missing asset 404 | Pending |
| VAL-008 | Preview noindex and isolation | Pending |
| VAL-009 | Backup/restore scope | Pending |
| VAL-010 | RC/stable metadata | Pending |
| VAL-011 | Four visual mockups | Pending |
| VAL-012 | Performance reference environment | Pending |

Existing VG/FIR/CG gates and SPK01–16 remain applicable; this table does not replace them. No provider capability or application behavior has been tested in this workstream.

## 8. Canonical destinations and exit assessment

Governance: docs/governance/{engineering-baseline,consolidation-register,requirements-traceability,open-items}.md. Product: docs/product/ and features/. Architecture/domain/data/integrations/design/testing/deployment/reference: respective approved directories. ADRs: docs/decisions/. Implementation: docs/implementation/{README,implementation-plan,milestones,dependency-graph,task-index,integration-register}.md and tasks/, spikes/, evidence/ as needed. Root AGENTS.md is the operational entry point.

- Source reading: complete for both snapshots.
- Source dispositions: all checklist entries and substantive MVP source lines mapped; compound requirements grouped where they share treatment. Canonical atomic requirement IDs and bidirectional traceability remain M00-W2/W3 work.
- REC-01–08: owner approved; no remaining owner decision on those items.
- Persistent register: prepared as a standalone Markdown deliverable, not committed to a repository.
- Historical decision transcript audit: not independently completed; exact decision references and any uncertain extensions must be checked during canonical documentation preparation. Do not silently elevate an uncertain mapping to a normative requirement.
- M00-W1 acceptance: pending owner review of this artifact. EB-001, task inventory, DAG, actual AGENTS.md, dry run, technical validations and Stage 14 authorization remain pending.
