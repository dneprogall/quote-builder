# QuoteBuilder — MVP specification and AI agent execution contract

**Status:** implementation-ready draft · **Priority:** ship a polished public React demo fast · **Language of product UI:** English + Russian.

## 0. Agent instructions (read first)

You are a senior React engineer implementing QuoteBuilder, a small but production-quality portfolio MVP for creating client quotations. Implement the **entire agreed MVP**, not a collection of mock screens. Work in the order specified below, maintain a working build after each phase, and never silently expand scope. If a decision is not specified, choose the simplest robust option, record it in `docs/DECISIONS.md`, and proceed. Ask only when blocked by credentials, irreversible external actions, or incompatible requirements. Never claim tests or functionality passed unless actually verified.

**Non-negotiable rules:**
1. **Design-system-only UI.** Every visible application UI element must be composed from the project's design-system components and tokens. No page-local bespoke buttons, inputs, dialogs, badges, tables, toasts, typography, colors, spacing or shadows. When a primitive is missing, implement it in the design system first, document its API and states, add component tests and a Storybook story, then use it in features. Third-party accessible primitives are permitted **inside the design-system implementation** only; feature pages must consume wrappers. Chart primitives and the PDF rendering engine are permitted behind dedicated adapters/components. No hard-coded hex colors, arbitrary pixel values or inline style literals in feature components (except calculated chart geometry where necessary). Responsive behavior and focus/accessibility are part of the system.
2. **Test each unit of owned behavior.** Every exported business utility, formatter, validator, calculation, custom hook, state action/store, adapter, and reusable design-system component must have corresponding automated tests. Every feature needs happy-path, invalid-input, empty/loading, error and permission cases where applicable. Trivial type declarations and barrel exports need no tests. Avoid tests that only assert a component renders without verifying behavior. Coverage report required; do not chase 100% by writing meaningless tests.
3. **Test as you go.** Implement a unit → test it → run targeted tests → integrate → run integration tests. Before completing a phase run lint, typecheck and the relevant test suite. Do not postpone tests until the end. Never disable a failing test to pass CI.
4. **No custom backend.** Use one managed BaaS, selected here as **Supabase** (Auth, Postgres, RLS); client-side React app only. Do not build Express, Next.js API routes, serverless business endpoints or custom infrastructure. Free tier and secure access policies. Supabase project setup may require human credentials; provide SQL migrations and setup steps. Do not place service-role keys in the client.
5. **MVP discipline.** Implement only `P0` features before polishing. `P1` is optional and must not delay deployment. Never implement `OUT` features unless specifically approved.
6. **Secure by default.** Never commit secrets, expose other users' quotes, use untrusted HTML, or treat frontend checks as authorization. Ensure RLS for every user-owned table; test policy behavior with separate users where feasible.
7. **Real behavior over fake success.** No stubbed CRUD in the authenticated application. Demo mode may use seeded isolated data, clearly labeled, and must not mutate other users' data.
8. **Report progress.** At each phase update `docs/IMPLEMENTATION_STATUS.md` with completed items, tests run/results, blockers, and next steps. Use checkboxes in this file for implementation status; the source checklist's checkboxes indicate *selection*, not progress.

## 1. Product definition and scope

**Product:** QuoteBuilder, a responsive web app allowing freelancers and small service businesses to create, edit, price, preview, and export professional client quotations.

**Primary flow:** sign in → create/select client → create quote → add/reorder line items → set discount/tax → see accurate totals → save → preview → download PDF → edit/duplicate/archive/delete later.

**Success criteria:** A new user can complete the primary flow without developer assistance; a public reviewer can explore a safe demo; core calculations are deterministic and tested; deployed demo works on phone and desktop; no exposed private data.

### P0 — required functionality

#### Authentication and account
- Email/password sign up, sign in, sign out using Supabase Auth; protected app routes; authenticated session persistence and sign-out cleanup.
- Profile: display name, business name, optional contact email, default currency; editable form.
- Settings: light/dark theme toggle, EN/RU language toggle without reload, default currency and default tax rate; persist per account where appropriate. System-theme following is **not required**.
- Dedicated loading, invalid credentials, unauthorized/session expired and retry states.

#### Dashboard
- KPI cards: total quotes, draft quotes, accepted quotes, quoted total for a selected currency (do not sum different currencies), and recent quotes.
- One small chart (monthly quoted totals for selected currency or quote status distribution) with meaningful empty state. Chart uses a design-system wrapper.
- Primary CTA: Create quote.

#### Clients
- Create, view, edit, delete clients: name required, email optional, phone optional, company optional, billing address optional.
- Client search with debounce, sort and pagination; confirmation for deletion; disallow deletion of a client referenced by a quote or use a clearly documented safe policy.
- Client detail and associated quotes list (may be a compact view).

#### Quotes
- Quote list with search (quote number/client), multi-field filters (status and client), sorting (date/total), and paginated data fetching. Filter/sort/page state reflected in URL and restored on navigation.
- Create/edit/duplicate/view/delete quotes; status `draft | sent | accepted | rejected` (manual status updates; no email delivery integration).
- Fields: quote number (unique per owner), client, issue date, expiry date optional, currency, notes optional, line items (description, quantity, unit price), percentage or fixed discount, tax percentage, status.
- Add/remove/reorder line items via **accessible drag-and-drop** with keyboard fallback and move-up/down controls. This is the selected `[ONE]` advanced feature assigned to QuoteBuilder.
- Immediate totals preview, persisted after save; unsaved-changes warning on route exit/browser unload (where supported); validation errors inline.
- Quote detail/print-friendly preview; client-side PDF export of the **currently saved** quote (explicit product exception to the source checklist's unchecked optional `[ONE]` PDF export). PDF must include business/client details, dates, itemized totals, currency, quote number, notes; test the data/formatting layer and smoke-test generation. Do not add file upload.
- Confirm destructive actions, toast success/error notifications, empty/loading/error/retry states.

#### Public demo
- Public landing/demo entry with a clearly labeled **Try demo** action. Recommended: separate demo mode with local seeded mock repository and no authentication or production database writes. Demo supports the core workflow and resets safely; explain that demo data is temporary. Real signed-in mode always uses Supabase. Never provide a shared writable production account.
- Public live deployment and screenshots using synthetic sample businesses/clients.

### Pricing and data rules (must be unambiguous)
- Use decimal-safe arithmetic (e.g. `decimal.js`) for money. **Never calculate totals using JS floating point directly.**
- Store money as integer minor units for each currency (or exact decimal numeric in DB with a documented conversion strategy). Choose and document one consistent approach. Support ISO currency precision (not all currencies have 2 decimals).
- Line subtotal = quantity × unit price; sum line subtotals; apply discount to subtotal; apply tax to discounted subtotal; total = subtotal − discount + tax. Round at clearly defined boundaries using a documented rounding mode and apply the same rules to UI, persistence and PDF.
- Quantity > 0; unit price >= 0; tax between 0 and 100%; percentage discount between 0 and 100%; fixed discount between 0 and subtotal; no negative totals. Quote requires ≥1 line item, client, currency and issue date; expiry cannot precede issue date.
- Do not silently convert between currencies. Dashboard monetary aggregation must filter by currency.
- Quote numbers must be unique per user; collision errors must be handled gracefully.
- Status changes are explicit user actions; no pretend automatic email sending.

### P1 — optional only after MVP shipped
- More PDF templates, richer client details, custom branding, reusable product/service catalog, advanced dashboard, advanced keyboard shortcuts.

### OUT — deliberately excluded
- Email sending, payments, invoice issuance, legal tax compliance guarantees, inventory, collaboration, multi-tenant teams, admin roles, realtime sync, uploads, CSV import/export, audit log, offline-first sync, AI generation, complex permissions, external accounting integrations, mobile app.

## 2. Architecture and stack

- React + TypeScript (strict) + Vite + React Router.
- Feature-based folders: `features/auth`, `dashboard`, `clients`, `quotes`, `profile`, `settings`, `demo`.
- `shared/design-system` for tokens, components and stories; `shared/lib` for utilities; `shared/api` for adapters; `shared/i18n`; `shared/config`.
- TanStack Query for remote/server state and caching, request cancellation/stale-response handling; Zustand for small client-only state (theme, transient UI); never duplicate query data in Zustand.
- Supabase Auth + Postgres + RLS; repository interfaces and Supabase adapters; separate in-memory demo adapter using the same interfaces.
- React Hook Form + Zod for forms and schemas; shared domain validation for server/client constraints where feasible.
- `decimal.js` for calculations; a date utility only if needed; PDF via a client-side library selected for reliable typography and print output.
- Vitest + React Testing Library + user-event + MSW (or repository mocks), Playwright for E2E, Storybook for UI catalog.
- ESLint, Prettier, GitHub Actions, `.env.example`, Sentry and privacy-conscious analytics (e.g. PostHog) behind consent/configuration where applicable. Do not send client names, addresses, quote contents, or monetary line items to analytics.
- Lazy-loaded feature routes and code splitting. Optimize for meaningful Lighthouse results, not speculative memoization.

### Domain models (conceptual)
- `Profile { userId, displayName, businessName, contactEmail?, defaultCurrency, defaultTaxRate, locale, theme }`
- `Client { id, ownerId, name, company?, email?, phone?, billingAddress?, createdAt, updatedAt }`
- `Quote { id, ownerId, clientId, quoteNumber, status, currency, issueDate, expiryDate?, notes?, discountType, discountValue, taxRate, createdAt, updatedAt }`
- `QuoteLineItem { id, quoteId, position, description, quantity, unitPrice }`
- Calculated totals may be derived rather than duplicated; if stored, define consistency rules.
- DB constraints: ownership, foreign keys, valid statuses, nonnegative amounts, quote-number uniqueness per owner; RLS policies for SELECT/INSERT/UPDATE/DELETE scoped to `auth.uid()`.
- **Security note:** Ensure child line-item access is constrained through ownership of its parent quote; do not rely solely on filtering by `quote_id` in the frontend.

## 3. Design system — strict implementation contract

Build the design system **before** feature pages. Use a coherent restrained visual language suitable for B2B SaaS; create tokenized light/dark themes and responsive layouts.

**Tokens:** semantic colors (background/surface/text/muted/border/primary/danger/success/warning/focus), typography scale, spacing, radii, shadows, breakpoints and motion where used. Theme switching via tokens only.

**Components (implement as needed, before first feature usage):** `Button`, `IconButton`, `Text`, `Heading`, `Link`, `Card`, `Badge`, `TextField`, `Textarea`, `Select`, `Checkbox`, `DateField`, `NumberField`, `FormField`, `Dialog/ConfirmDialog`, `Toast`, `Tabs`, `Table/DataList`, `Pagination`, `SearchField`, `FilterControls`, `Skeleton`, `EmptyState`, `ErrorState`, `Spinner`, `AppShell`, `PageHeader`, `KpiCard`, `ChartContainer`, `LineItemRow`, `MoneyDisplay`.

Each component must support relevant sizes/variants, disabled/focus/error/loading states, keyboard access, labels and screen-reader semantics; have at least one behavioral test and Storybook story including important states. Prefer accessible headless primitives (e.g. Radix) wrapped by the project's design-system API. Do not use raw third-party UI widgets directly in feature components. Feature-specific compositions may live under `features/*/components` **only if built from shared design-system primitives**; if a pattern is reused across features, promote it into the design system.

**Review gate:** Before merging a phase, search changed feature files for hardcoded colors, ad-hoc spacing, native `<button>/<input>/<select>` outside the design system, direct imports from headless UI libraries, and duplicate visual primitives. Fix violations.

## 4. Test strategy and definition of “each unit”

- **Unit:** quote math, rounding/currency formatting, quote number validation, date checks, Zod schemas, filtering/query-param serialization, selectors, state actions, reusable hooks, repository mapping, permission/error mapping, i18n helpers.
- **Component:** every design-system primitive and interactive feature component; test user-visible behavior, disabled/loading/error states and keyboard interactions as relevant.
- **Integration:** sign-in form with mocked auth; client CRUD with mocked repository; quote editor + validation + totals + persistence + error; list URL filters; demo mode isolation.
- **E2E:** real browser journey: sign up/sign in (or pre-created test user) → create client → create quote → add/reorder item → save → edit → filter → PDF → delete → sign out. Separate public demo smoke test. Run against a dedicated test environment with seeded synthetic data, never production user data.
- **Security:** verify user A cannot read/change user B's clients, quotes, line items. RLS verification requires an isolated test Supabase environment or explicit documented manual test; mocked client tests are not proof of RLS.
- **PDF:** test exported content model and calculations; add browser smoke test that a PDF file is produced and has nonzero size; optionally inspect text if stable.
- **Coverage:** generate line/branch reports and publish CI artifacts. Aim for strong domain/business-logic coverage (suggested ≥90% for pricing/validation modules), without imposing an artificial global 100% threshold.
- **No false confidence:** tests must exercise outcomes, not implementation details. Never snapshot entire pages as the sole assertion.

## 5. Implementation order (strict milestones)

### Phase 0 — bootstrap and scope lock
- [ ] Initialize Vite React TS strict project, router, package manager lockfile, lint/format/test scripts, README skeleton, `.env.example`.
- [ ] Add folder boundaries and basic CI (lint, typecheck, unit tests, build).
- [ ] Write `docs/DECISIONS.md`, `docs/IMPLEMENTATION_STATUS.md`; document BaaS credentials/setup blockers.
- **Exit:** clean build, lint, typecheck and test runner.

### Phase 1 — design system foundation
- [ ] Define tokens/themes, typography, app shell and navigation.
- [ ] Implement foundational primitives with tests + Storybook stories; create remaining primitives just-in-time before use.
- [ ] Add responsive layouts, focus management and basic accessibility.
- **Exit:** Storybook works; UI tokens and primitive tests pass; no feature UI bypasses design system.

### Phase 2 — domain and data contracts
- [ ] Define domain types, validation schemas and quote calculation engine with thorough unit tests, including decimal edge cases, zero-decimal currencies, discounts and tax rounding.
- [ ] Define repositories and demo adapter; Supabase schema/migrations, indexes, constraints and RLS policies.
- [ ] Build API error mapping and Query client.
- **Exit:** business rules are tested independently of React; RLS design documented.

### Phase 3 — authentication, profile and settings
- [ ] Implement Supabase auth, protected routes, session restoration, logout, profile and preferences.
- [ ] EN/RU dictionaries and instant language switching; light/dark tokens and persisted preference.
- [ ] Unit/component/integration tests for auth and settings.
- **Exit:** users cannot access private routes unauthenticated; all UI uses translated strings.

### Phase 4 — clients
- [ ] Client CRUD, forms, validation, list search/debounce/sort/pagination, empty/error states.
- [ ] Test repository adapter, forms, search race conditions and destructive action confirmation.
- **Exit:** real Supabase CRUD works with owner isolation.

### Phase 5 — quotes (core value)
- [ ] Quote CRUD, item editor, drag/drop + keyboard fallback, quote math, client selector, statuses, duplicate, confirmation, URL list state, unsaved-change protection.
- [ ] Quote preview and downloadable PDF with tested calculation/formatting adapter.
- [ ] Test form validation, all calculation branches, save errors, item reorder, pagination and PDF smoke.
- **Exit:** full primary user flow works on mobile and desktop.

### Phase 6 — dashboard and demo
- [ ] KPI cards and chart, with currency-aware totals and empty/loading/error states.
- [ ] Public isolated seeded demo mode, clear reset behavior and no production writes.
- [ ] Tests for aggregation, demo repository and isolation.
- **Exit:** reviewer can explore without credentials.

### Phase 7 — hardening and delivery
- [ ] Add E2E flows, verify RLS with separate users, run full test suite and fix failures.
- [ ] Run accessibility/keyboard/responsive checks; check Lighthouse/Web Vitals, optimize obvious issues.
- [ ] Configure error monitoring and privacy-conscious analytics, deployment previews and production deploy.
- [ ] README with setup, architecture, decisions, limitations, screenshots, testing, CI, demo link; short English freelance case study.
- **Exit:** CI green, public live demo functional, all P0 acceptance criteria met, no critical bugs or leaked secrets.

## 6. Acceptance checklist (release blocker)

- [ ] Full client/quote workflow persists real data in authenticated mode.
- [ ] Every application screen uses only design-system components/tokens; Storybook documents component states.
- [ ] Every behavior-bearing unit and reusable component has meaningful automated tests; coverage report generated.
- [ ] Quote calculations are decimal-safe and match preview/PDF.
- [ ] Protected routes and Supabase RLS enforce per-user isolation.
- [ ] EN/RU, light/dark, responsive mobile/tablet/desktop, accessibility basics work.
- [ ] Search/debounce, filters, sort, pagination and URL state work.
- [ ] Loading, empty, error/retry, invalid input and destructive confirmations are covered.
- [ ] Public demo is isolated, safe and usable without account credentials.
- [ ] CI lint/typecheck/tests/build pass; Playwright happy path passes.
- [ ] README, screenshots, architecture, tradeoffs, known limitations and English case study exist.
- [ ] Public deployment works; no critical errors, exposed secrets or unauthorized data access.

## 7. Source checklist mapping and intentional deviations

This spec is derived from `Portfolio_Engineering_Requirements_Checklist_v2(1).md`:
- Applies checked `[ALL]` and `[WEB]` requirements to QuoteBuilder: auth, CRUD, KPI, chart, profile/settings, search/filter/sort/pagination, design system, BaaS, testing, CI, docs and public demo.
- Applies `[React]` technology preferences: Zustand/Redux Toolkit (choose Zustand) and TanStack Query.
- Allocates the selected `[ONE]` **drag & drop** feature to QuoteBuilder. Other `[ONE]` features are not inherited automatically.
- Explicit **product-driven exception:** implement PDF export even though optional `[ONE]` export was unchecked; generating quotations as PDF is central to QuoteBuilder's commercial usefulness.
- Excludes `[MOBILE]` items entirely. Excludes unchecked optional capabilities unless separately specified in P0.
- Source checklist's four-app requirement is portfolio-wide, **not** a requirement to create additional projects in this QuoteBuilder repository.
- Source checklist's checkboxes mean selected/unselected requirements, **not** completion. Progress belongs only in `docs/IMPLEMENTATION_STATUS.md`.

## 8. Copy/paste execution prompt

> Read `QuoteBuilder_MVP_Agent_Spec.md` fully and treat it as the authoritative product and engineering contract. Implement QuoteBuilder in its specified phases, starting with Phase 0. Do not build outside P0. The UI must use only the design system; create and test a design-system component before using it in a feature. Add meaningful unit tests for every behavior-bearing utility, hook, store, adapter and reusable component, plus integration/E2E tests as specified. After each phase, run lint, typecheck, relevant tests and build, then update `docs/IMPLEMENTATION_STATUS.md` with results and remaining work. Use Supabase with RLS; never expose secrets or build a custom backend. Make reasonable decisions independently, document them, and report blockers requiring my input. Start now with Phase 0 and continue sequentially until all P0 acceptance criteria pass, unless blocked by external credentials or deployment authorization.
