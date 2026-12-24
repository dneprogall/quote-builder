---
id: PLAN-M00-W4
title: Eligibility and validation plan
type: procedural
status: Draft
scope: QuoteBuilder P0
---
# Eligibility and validation plan

The owner confirmed W3 completion on 2026-12-19. The owner confirmed W4 completion on 2026-12-21. EB-001 remains pending. See the [integration register](integration-register.md) for task-level use of each investigation. See the [Gate A review](../evidence/M00-W4-eligibility-review.md) for dated official sources, limitations and the SPK-03 authorization boundary. Earliest applicable gate prevails.

| Spike | VAL | Objective | Gate | Constraints | Required evidence | Result |
|---|---|---|---|---|---|---|
| SPK-01 | VAL-001 | Supabase Free | A / before hosted adoption | Official limits, pause, quotas, terms; one project, no billing | Document current terms and capacity; no hosted creation | Passed for published conditions only |
| SPK-02 | VAL-002 | Cloudflare Pages Free | A / before hosting adoption | Direct Upload, quotas, HTTPS, free subdomain | Document terms and deployment constraints; no deployment | Passed for published conditions only |
| SPK-03 | VAL-003 | GitHub Free controls | A / before relying on controls | Public repo rules, Actions quotas, required checks | Document support and test controls in authorized repository | Passed in the authorized sandbox. Recheck before project reliance. [Sandbox results](../evidence/M00-W4-github-controls.md) |
| SPK-04 | VAL-005 | Node and pnpm | Before M01 adoption | Node 26 LTS preferred, conditional 24 fallback | Record versions and clean frozen install/build | Accepted [runtime](../evidence/M01-SPK-04.md) |
| SPK-05 | VAL-005 | Dependency compatibility | Before each adoption | Peer constraints, licenses, security, ESM | Record exact versions and relevant build/test results | Accepted [foundation matrix](../evidence/M01-SPK-05.md) only |
| SPK-06 | — | Local Supabase CI | B / M01 | Docker local only, synthetic data, fail closed | Run local startup, migrations, tests and negative target check | Passed [locally](../evidence/M01-SPK-06-local.md) and in [CI](../evidence/M01-SPK-06-ci.md) |
| SPK-07 | VAL-006 | Secure password change | Before M03 dependent auth | No email OTP/SMTP dependency | Test authenticated password change, session and failure paths | Not Run |
| SPK-08 | — | Lossless decimal transport | Before M05 persistence | Exact strings, raw scale, NUMERIC bounds | Roundtrip USD/JPY/KWD, max values and rejected excess scale | Not Run |
| SPK-09 | VAL-004 | FX coverage | Before M08 FX adoption | All 90 directed pairs across ten currencies | Enumerate pairs, record rate/date, failures and provider terms | Not Run |
| SPK-10 | — | PDF Cyrillic | Before M07 renderer adoption | A4, selectable Cyrillic, repeated headers | Generate synthetic multipage EN/RU PDFs and inspect output | Not Run |
| SPK-11 | — | Demo cross-tab locking | Before dependent demo writes | Web Locks, fail closed, no lost writes | Concurrent writes and unsupported API behavior | Not Run |
| SPK-12 | VAL-007 | SPA routing | Before hosting acceptance | Deep links, unknown route, missing asset 404 | Verify actual hosting responses and content types | Not Run |
| SPK-13 | VAL-008 | Preview isolation | Before preview acceptance | Demo only, no backend keys, noindex | Inspect bundle, network and response headers | Not Run |
| SPK-14 | VAL-009 | Backup restore | Before risky migration/release | Encrypted local backup, isolated restore | Restore synthetic backup and compare integrity | Not Run |
| SPK-15 | VAL-010 | Release metadata | Before RC finalization | Exact revision, immutable tag, artifact version | Rehearse candidate metadata and stable tag sequence | Not Run |
| SPK-16 | VAL-012 | Performance reference | Before dependent performance verification | Reference environment, measurement methodology | Record device/browser/network, repeatable commands and budgets | Not Run |

VAL-011: four visual references; owner approval before dependent UI implementation. Not Run.

Gate A: SPK-01–03 eligibility evidence required before baseline acceptance as applicable; the owner authorized only the GitHub sandbox experiment. No billing or further provisioning is authorized. All other checks retain their earliest dependent gate. A documented candidate is not a validated candidate.
