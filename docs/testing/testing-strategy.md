---
id: SPEC-TST-STRATEGY
title: Testing Strategy
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Testing Strategy

Working canonical specification; EB-001 pending. Based on the approved consolidation register, original source requirements and available Stage 09–13 decision context. Atomic requirement IDs and independent historical audit remain pending. No implementation authorization.

## Test architecture
Use Vitest, React Testing Library, user-event, MSW or repository doubles, Playwright, V8 coverage, Storybook and axe/jest-axe. Exact versions and compatibility remain VAL-005. Test observable behavior rather than internal implementation. Every behavior-bearing exported utility, formatter, validator, calculation, hook, store, adapter and reusable UI component MUST have meaningful automated tests. Trivial types and barrels need no tests. Cover applicable happy, invalid, empty, loading, error and permission paths. Whole-page snapshots alone are insufficient.

| Layer | Scope | Environment |
|---|---|---|
| Unit | Domain, finance, validation, formatting, URL codecs, mappers, selectors, error mapping | Deterministic isolated process |
| Component | DS variants, forms, focus, keyboard, disabled/loading/error, localization | DOM runner; browser where necessary |
| Application integration | Auth/session, CRUD, editor, query invalidation, URL state, races | Real application with controlled repository or MSW boundary |
| Adapter contract | Same observable repository behavior for demo and production | Demo storage and real local Supabase |
| Database integration | RLS, grants, RPC, rollback, OCC, number allocation, raw precision | Real isolated local Supabase |
| E2E | Critical user journeys and demo isolation | Playwright, synthetic data, local test backend |
| Artifact | PDF text/layout, Storybook, build and deployment checks | Actual generated artifacts |

Mocks MUST NOT substitute for mandatory real integration. Test database target must be known, local and isolated; fail closed if unavailable. Never fall back to hosted or mocked DB. Exercise A/B/anonymous identities using real JWTs and known foreign IDs; privileged setup is separate from assertions. Check reads, inserts, updates, deletes, RPCs, direct write denial, cross-owner client/item references, rollback after late failure, concurrent stale versions and unique owner-scoped numbering (not gaplessness). Check no partial writes. Run shared contract tests against both adapters, including missing records, validation, conflict, referenced deletion, sorting/pagination and reset where applicable. Demo cross-tab locking requires SPK-11.

## TDD and task workflow
Before implementation map each AC to a verification method. Establish relevant baseline and distinguish pre-existing failures. Write independent expected outcomes; RED must fail for the intended missing behavior, not broken setup. Immediate green requires investigation; no artificial RED for docs/config/spikes. Protect approved tests; implement simplest compliant GREEN, refactor, run targeted then module/static/contract/browser checks as applicable, inspect actual diff, commit only after precommit DoD, verify committed correspondence. Mandatory CI on final integration revision. See [integrity policy](test-integrity-policy.md) and [gates](quality-gates.md).

## Browser journeys
Critical Chromium PR journey: signup/signin or seeded test identity, create client, create quote, add/reorder lines, save, edit, filter, export actual PDF, delete and sign out. Verify protected routes, session restoration, cache cleanup and account switching; demo independent entry, edits, export, reset and production isolation. Extend Firefox/WebKit/mobile at release; exact browser/device matrix pending historical reconciliation. No arbitrary sleeps; use observable conditions. Retries cannot conceal defects. Verify failure paths, including stale saves and export failure. See [manual checks](manual-verification.md).

## Progressive integration
M01 runner/static/architecture/local DB CI; M02 component/Storybook/a11y; M03 auth/RLS; M04 clients/contracts; M05 independent finance goldens and atomic persistence; M06 editor/E2E; M07 PDF; M08 FX/dashboard; M09 demo/landing; M10 full system regression; M11 release and production smoke. Earlier applicable gates take precedence. Test infrastructure must demonstrate detection of failures (including architecture positive and negative cases). Stryker and selective fast-check are candidates; no mutation threshold without baseline and approval.
