---
id: SPEC-INF
title: Infrastructure
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Infrastructure

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Eligibility
Strict $0 recurring and usage cost; no paid domain, SMTP, hosting, external telemetry or agent infrastructure. Maximum one hosted Supabase project; local Docker instances allowed. Cloudflare Pages Free static SPA via Wrangler Direct Upload from GitHub Actions. The owner designated `dneprogall/quote-builder` as the public GitHub Free project repository. Reserve `dneprogall/quote-builder-w4-checks` for synthetic SPK-03 checks only. Standard hosted Linux runner candidate. No custom backend. No provider capability is verified by this document.

| Validation | Required evidence |
|---|---|
| VAL-001 / SPK-01 | Supabase free eligibility, limits, pause, backup and auth constraints |
| VAL-002 / SPK-02 | Pages free limits, direct upload, HTTPS and preview |
| VAL-003 / SPK-03 | GitHub Free controls and CI eligibility |
| VAL-005 / SPK-04–05 | Supported runtime and compatible pinned dependencies |
| SPK-06 | Isolated local Supabase CI |
| VAL-007 / SPK-12 | SPA deep links and missing asset 404 |
| VAL-008 / SPK-13 | Preview isolation and noindex |
| VAL-009 / SPK-14 | Local backup and restore |
| VAL-010 / SPK-15 | Release metadata |

Check official terms and practical evidence before applicable gate. If free eligibility fails, stop affected work and escalate; no automatic paid upgrade or second project. Node 26 LTS preferred, Node 24 fallback conditional on validation; exact versions not yet selected. Historical FIR/VG identities remain unverified under [CR-0017](../governance/CR-0017.md). Keep all applicable gates.
