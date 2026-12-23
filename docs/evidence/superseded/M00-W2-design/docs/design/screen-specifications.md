---
id: SPEC-UX-SCREENS
title: Screen Specifications
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Screen Specifications

Working canonical specification; EB-001 pending. Based on the approved consolidation register, B01–B04 working specifications and available Stage 08 decision context. MUST denotes an approved obligation; candidate details are not binding. No implementation authorization.

## Screen inventory
| Screen | Required composition and behavior |
|---|---|
| Landing | Product name, description, features, actual synthetic screenshots, Try Demo, Sign In/Up; optimized images; backend-independent demo |
| Sign in/up | Labeled email/password, validation, pending/error feedback, pre-signup warning about deferred verification/recovery |
| Dashboard | Period selector, six KPI slots (sixth definition unresolved W2-OI-01), status donut, monthly chart, recent five, Create Quote; independent section states, approximate FX |
| Clients list | Search name/company/email, 300 ms debounce, sort, 20/page, URL restoration, create/edit modal, confirm deletion |
| Client details | Contact details, related quotes, edit/delete; referenced deletion blocked |
| Quotes list | Search number/title/client, status/client/currency filters, sort and pagination; total sort only single currency; mobile cards |
| Quote details | Saved values, status actions, edit/duplicate/delete/preview/export; approximate FX where specified |
| Quote editor | Client selector and inline create, number/title/dates/currency, 1–50 lines, reorder, discounts/tax/notes, live totals, save and Save & Export; dirty guard |
| Preview | Saved document model, live business/client details, independent document language, light A4 representation; no separate print feature |
| Settings | Readonly account email, display/business details, defaults, theme/language, secure password change, demo reset in demo only |
| Not found / protected access | Meaningful recovery and safe navigation; no private data leakage |
Demo shares screen compositions with permanent mode indicator and appropriate reset/disclaimer. Production-only auth must not be exposed in demo-only preview. Incomplete business details block PDF only. Preserve drafts on failure/conflict; inline client creation does not save quote. Exact route/query literals remain governed by [routing](../architecture/routing-and-navigation.md). Product behavior remains authoritative in [feature specifications](../product/functional-requirements.md).
## Visual acceptance
Dashboard and Quotes List require approved light/dark mockups before dependent UI work (VAL-011). Do not invent sixth KPI, exact chart metric or default sort to fill mockups. Screen structure here is not pixel-level approval.
