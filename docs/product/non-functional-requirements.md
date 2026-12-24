---
id: SPEC-PRD-NFR
title: Non-functional Requirements
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Non-functional Requirements

Baseline: EB-001 pending. Source: approved consolidation register and Stages 01–13. Requirements are proposed canonical wording of approved decisions; no implementation or verification is claimed.

Design-system-only UI; responsive mobile/tablet/desktop; WCAG 2.2 AA target; keyboard and focus management. No secret exposure, unsafe HTML, cross-owner access or private cache persistence. RLS and real isolated local integration tests required. Test every behavior-bearing unit; independent finance golden tests and approved branch thresholds. Lazy routes/heavy features, optimized images, measured performance. Targets: LCP <=2.5s, INP <=200ms, CLS <=0.1 (field p75); landing JS <=150 KB gzip, app shell <=250 KB; standard save <=2s, standard PDF <=3s, 50-item PDF <=10s, methodology VAL-012 pending. $0 infrastructure, max one hosted Supabase, no custom backend, Cloudflare Pages Free candidate subject to validation. Detailed security, performance and testing policies owned by later W2 groups.
