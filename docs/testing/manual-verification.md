---
id: SPEC-TST-MANUAL
title: Manual Verification
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Manual Verification

Working canonical specification; EB-001 pending. Based on the approved consolidation register, original source requirements and available Stage 09–13 decision context. Atomic requirement IDs and independent historical audit remain pending. No implementation authorization.

## Evidence protocol
For each applicable check record requirement/task, revision, environment/browser/device, steps, expected and observed result, date, sanitized evidence and limitations. Use Passed/Failed/Not Run/Blocked/Inconclusive/Not Applicable. No prefilled pass. Automated checks supplement manual checks; manual checks do not replace mandatory real DB or automated tests.

| Area | Manual checks |
|---|---|
| Responsive | 320/375/430/768/1024/1440 CSS px; no lost actions or unintended overflow; mobile cards, editor stack, full-screen client dialogs |
| Themes/locales | Light/Dark × EN/RU risk-based combinations; long labels, dates, money, localized ARIA; no missing translations |
| Accessibility | Keyboard order, visible/unobscured focus, dialog return, screen-reader spot checks, labels/errors/live regions, contrast, 200% resize, 320px reflow, reduced motion, touch targets |
| Reorder | Mouse, touch, keyboard and move buttons; correct ordering and announcements |
| Auth | Session restoration, logout, protected route, safe returnTo, account switch cache isolation, password change |
| CRUD/editor | Validation, loading/empty/error, confirmation, conflicts, dirty guard, newer edits after save, no false success |
| Demo | Independent entry, permanent badge, reset confirmation, corruption handling, no production requests, storage loss explanation |
| Dashboard/FX | Period, empty/error sections, stale rates, no partial totals, approximate labeling |
| Visual | Compare approved four VAL-011 references before affected UI acceptance; owner approves baselines and changes |

Critical Chromium PR checks; extended Firefox/WebKit/mobile release and real-device spot check. Exact device/browser selection remains open. See [accessibility](../design/accessibility.md), [responsive design](../design/responsive-design.md) and [visual references](../design/visual-references.md).

## Actual PDF inspection
Verify actual generated nonempty PDF, A4 light layout, selectable Cyrillic, EN/RU document language, correct saved quote/business/client/dates/number/notes and exact totals, no FX/status/payment/logo, multipage 50-line layout with repeated headers, no clipped content, demo disclaimer on every page, filename and download behavior. Dirty Save & Export waits for confirmed saved revision; failed save produces no export; clean export does not mutate. Incomplete business blocks PDF only. Inspect actual artifact text and visual layout; do not infer from HTML preview. Historical P01–P10 identities remain unverified under [CR-0017](../governance/CR-0017.md). See [PDF exporter](../integrations/pdf-exporter.md).

## Production smoke checklist
After explicit release authorization use synthetic data and demo-first flow. Check landing, HTTPS/security headers, deep links, unknown route, missing asset behavior, independent demo entry, demo edit and PDF, synthetic signup/session, protected route, business profile, client, quote, PDF, dashboard, logout and release metadata. Preserve PST01–18 references for W3 and release documentation under [CR-0017](../governance/CR-0017.md). Individual historical identities remain unverified. Record actual execution separately. Never use real customer data. Stop and report security/data/finance failures; do not silently retry or alter protected checks.

## Performance evidence
Record reference device/browser/network, build revision, dataset, measurement method and raw results; VAL-012 pending. Distinguish lab measurements from field targets. No production smoke, PDF generation or browser execution performed during documentation preparation.
