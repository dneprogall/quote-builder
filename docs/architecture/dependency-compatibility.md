---
id: SPEC-ARC-DEPS
title: Dependency Compatibility
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Dependency Compatibility

Baseline: EB-001 pending. Working canonical wording based on approved consolidation register, W2-B01 and available Stage 03–13 decision context. Not execution authorization or verified implementation.

## Approved technology direction
Consult VAL-005 and applicable spikes for approved versions. A candidate is not a verified dependency.

| Area | Selected direction / candidate | Adoption milestone / prerequisite |
|---|---|---|
| Runtime/toolchain | Node 26 LTS preferred; Node 24 fallback conditional; pnpm, Vite, strict TS | M01; VAL-005, SPK-04/05 |
| UI/runtime | React, React Router, TanStack Query, Zustand as justified | M01–02; SPK-05 |
| Design | Tailwind semantic CSS variables, Radix wrappers, CVA, clsx, tailwind-merge, Lucide, Inter Cyrillic | M02 onward; SPK-05 |
| Localization | i18next | M02 |
| Forms and validation | React Hook Form, Zod | M03 |
| Data | Supabase JS, local CLI/Docker | M01/M03; SPK-06/07/08 |
| Finance | decimal.js | M05; SPK-08 |
| Reordering | dnd-kit | M06; keyboard/touch verification |
| PDF | @react-pdf/renderer candidate | M07; SPK-10 |
| Charts | Recharts | M08; lazy loading |
| FX | Frankfurter v2 candidate | M08; VAL-004/SPK-09 |
| Demo concurrency | Web Locks API candidate | Before dependent writes; SPK-11 |
| Testing | Vitest, RTL, user-event, MSW, V8, Playwright, axe/jest-axe, Storybook | Progressive M01–10 |
| Engineering | ESLint, Prettier, Husky, GitHub Actions | M01 |

## Adoption rules
Validate runtime/OS/browser compatibility, peer dependency constraints, ESM/build/test integration, license, maintenance/security posture, free-tier constraints and actual required behavior. Pin selected versions and runtime; commit lockfile; use frozen installation in CI. Do not add unused dependencies or adopt an unvalidated candidate. New dependency adoption and consequential substitutions require owner approval. No unreviewed remote scripts or global installs without authorization.

## Validation record
Record candidate/version, environment, official evidence, experiment commands, results, limitations, decision and affected tasks. [SPK-04](../evidence/M01-SPK-04.md) passed locally. [SPK-05](../evidence/M01-SPK-05.md) passed locally for the foundation candidates. The owner accepted the foundation matrix on 2026-12-21. Recheck later additions at use. Provider and operational eligibility remain separate gates. Failed or inconclusive validation blocks dependent adoption; do not silently downgrade requirements. See [configuration](configuration.md).
