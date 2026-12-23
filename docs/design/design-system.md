---
id: SPEC-DS
title: Design System
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Design System

Working canonical specification; EB-001 pending. Based on the approved consolidation register, B01–B04 working specifications and available Stage 08 decision context. MUST denotes an approved obligation; candidate details are not binding. No implementation authorization.

## Architecture
Use Modern Minimal SaaS visual language: restrained Indigo/Slate, Inter with Cyrillic coverage, clear hierarchy and consistent density. Tailwind CSS consumes semantic CSS variables; Radix primitives MUST be wrapped behind project-owned component APIs. CVA, clsx and tailwind-merge are approved stack candidates subject to compatibility validation. Lucide icons MUST use accessible wrappers where interactive.
Feature screens MUST compose shared design-system primitives, not direct third-party widgets, arbitrary colors, ad-hoc spacing or duplicated controls. Feature-specific compositions remain feature-owned until genuine reuse warrants promotion. Chart and PDF rendering libraries are bounded exceptions, not permission to bypass tokens or accessibility in surrounding UI. Domain and application layers MUST NOT depend on presentation.
## Incremental delivery
| Wave | Milestone | Scope |
|---|---|---|
| DS-W1 | M02 | Tokens, themes, typography, shell |
| DS-W2 | M02–03 | Forms and feedback |
| DS-W3 | M03–04 | Dialogs and selects |
| DS-W4 | M04 | Lists and pagination |
| DS-W5 | M05–06 | Editor and money controls |
| DS-W6 | M07–08 | Preview and dashboard |
| DS-W7 | M09–10 | Audit and remediation |
Implement required primitives before first feature use; do not build unused abstractions. Each primitive MUST document API, relevant variants and states, keyboard behavior, behavioral tests and Storybook stories. Review changed feature files for raw controls, direct headless imports, hardcoded colors, ad-hoc spacing and duplicated primitives; architecture checks and review must detect violations. No blanket lint suppression.
See [tokens](design-tokens.md), [catalog](component-catalog.md), [accessibility](accessibility.md) and [application architecture](../architecture/application-architecture.md).
