# Requirement-level ADR applicability review

Proposed direct associations based on obligation meaning; not owner acceptance or implementation evidence. Unlisted requirements retain prior state.

| Requirement | Obligation | Proposed ADR |
|---|---|---|
| ARC-018 | Adapters map provider-specific failures to application-level outcomes; raw SDK errors MUST NOT escape into UI or expose sensitive data. | ADR-0004 |
| ARC-019 | Use design-system loading, empty, error/retry, inline validation, confirmation and toast patterns. | ADR-0012 |
| ARC-021 | Dashboard independent failures must not hide unaffected sections. | ADR-0003 |
| ARC-022 | Log only sanitized diagnostic context; never log tokens, credentials, raw customer records, quote contents or unredacted traces. | ADR-0004 |
| ARC-023 | Never suppress errors to pass verification. | ADR-0015 |
| ARC-024 | The FX provider receives currency/rate requests only, never customer or quote contents. | ADR-0004 |
| ARC-025 | Public landing and demo MUST operate without Supabase configuration or availability. | ADR-0017 |
| ARC-026 | Preview deployments MUST be demo-only. | ADR-0017 |
| ARC-027 | This residual trust risk MUST remain documented. | ADR-0004 |
| ARC-030 | `mode` is either app or demo, never arbitrary user input. | ADR-0017 |
| ARC-031 | Unknown routes show a meaningful not-found state; missing static assets must not be disguised as SPA HTML (VAL-007). | ADR-0017 |
| ARC-032 | Preview must not expose a usable production authentication path (VAL-008). | ADR-0017 |
| ARC-033 | Account transitions and mode changes must preserve isolation. | ADR-0007 |
| ARC-034 | Reset pagination when search/filter changes; invalid parameters resolve safely. | ADR-0003 |
| ARC-050 | Implement production repository ports using approved Supabase client configuration, generated types, boundary validation and explicit mappers. | ADR-0004 |
| ARC-051 | No custom backend or service-role key in browser. | ADR-0004 |
| ARC-052 | Use atomic RPC for quote aggregate writes; do not split into independent client requests. | ADR-0005 |
| ARC-053 | No hosted fallback. | ADR-0017 |
| ARC-054 | Public client URL/key are not private service credentials; never expose privileged secrets. | ADR-0004 |
| INF-001 | Record actual quota evidence and remaining headroom; no paid upgrades. | ADR-0016 |
| INF-002 | Stop affected work for critical security/data/finance issues, preserve evidence, notify owner, assess scope and authorize recovery. | ADR-0020 |
| INF-003 | No guaranteed availability or recovery SLA. | ADR-0016 |
| REL-001 | All applicable P0, real RLS/contracts, financial goldens, PDF, browser/a11y/performance, security, docs and exact revision CI. | ADR-0019 |
| INF-004 | Confirm target and scope, encrypt and checksum backup, verify isolated restore and integrity. | ADR-0020 |
| INF-005 | Record target, revision, authorization, commands, results, limitations and owner decision. | ADR-0020 |
| INF-006 | Stop affected access, notify owner, identify exposure without reproducing secret, authorize revocation/rotation, inspect logs and verify containment. | ADR-0020 |
| INF-008 | Confirm exact main revision, authorization, target and applicable gates. | ADR-0019 |
| INF-009 | Stop on failure. | ADR-0020 |
| INF-010 | Record target, revision, authorization, commands, results, limitations and owner decision. | ADR-0019 |
| INF-013 | Confirm schema compatibility and owner authorization; restore last-known-good frontend only if compatible. | ADR-0020 |
| INF-014 | Verify smoke. | ADR-0020 |
| INF-015 | No automatic DB rollback. | ADR-0020 |
| INF-016 | Record target, revision, authorization, commands, results, limitations and owner decision. | ADR-0020 |
| DS-002 | Every used primitive MUST have relevant size/variant and focus/disabled/error/loading states, documented props, at least one meaningful behavioral test and Storybook coverage of important states. | ADR-0012 |
| DS-003 | Test keyboard and screen-reader semantics where relevant. | ADR-0013 |
| DS-004 | Do not create empty components to satisfy inventory. | ADR-0012 |
| UX-002 | Validate currency change, warn no conversion, round/revalidate per financial specification. | ADR-0006 |
| UX-003 | Escape/cancel must not silently discard dirty input. | ADR-0003 |
| UX-004 | Use skeletons/spinners without claiming successful load. | ADR-0003 |
| UX-015 | Production-only auth must not be exposed in demo-only preview. | ADR-0017 |
| UX-016 | Preserve drafts on failure/conflict; inline client creation does not save quote. | ADR-0003 |
| UX-019 | Owner-approved visual references MUST precede affected UI implementation. | ADR-0012 |
| UX-020 | Both themes must express the same information hierarchy and accessible states. | ADR-0012 |
| UX-021 | Show dashboard KPI/chart/recent composition and quote list search/filter/sort/actions; use the approved Total Paid Amount KPI; do not resolve other unknown semantics by illustration. | ADR-0012 |
| UX-022 | Record reference identifier, file path, theme, locale, viewport, owner approval and revision. | ADR-0012 |
| UX-023 | Any semantic conflict must be resolved through change control. | ADR-0022 |
| UX-024 | Actual landing screenshots must come from implemented synthetic UI, not mockups presented as real product. | ADR-0012 |
| ARC-059 | Use cases orchestrate pure domain validation/calculation and repository ports. | ADR-0001 |
| ARC-060 | They MUST NOT depend on concrete SDKs or React. | ADR-0001 |
| ARC-061 | Validate immutable submitted snapshot, calculate totals, invoke atomic repository mutation, await confirmed saved revision, invalidate affected read models and report success. | ADR-0003 |
| ARC-062 | Preserve edits made after snapshot submission. | ADR-0003 |
| ARC-063 | No automatic non-idempotent write retry. | ADR-0003 |
| ARC-064 | Never export unsaved draft as saved. | ADR-0011 |
| ARC-065 | Use mode-specific QueryClient; invalidate after confirmed mutations according to [state management](../architecture/state-management.md). | ADR-0003 |
| ARC-067 | Validation MUST reject invalid values before persistence; database constraints enforce structural invariants independently. | ADR-0004 |
| ARC-068 | Confirm destructive actions; preserve form on conflict. | ADR-0003 |
| ARC-069 | Handle collisions without overwriting. | ADR-0005 |
| ARC-070 | No FX, status, payment details or logo in PDF. | ADR-0011 |
| ARC-071 | FX approximation only in dashboard/editor/details, never persist converted quote values. | ADR-0010 |
| ARC-072 | Missing rates must not produce misleading partial totals. | ADR-0010 |
| ARC-073 | Reset preserves preferences/FX/production data. | ADR-0007 |
| ARC-074 | Domain models MUST be independent of React, SDKs, storage, generated database types and network access. | ADR-0001 |
| ARC-076 | Only validated snapshots may reach mutation ports. | ADR-0001 |
| ARC-077 | Calculated totals: derived from validated financial inputs; persisted totals belong to the saved revision, never an independent editable source. | ADR-0003 |
| ARC-078 | Test validation boundaries, ownership mapping, exact decimal round trips, status values, version conflicts and prod/demo contract parity. | ADR-0007 |
| ARC-079 | No SDK mocks as proof of database isolation. | ADR-0004 |
| AUT-003 | Secure password change MUST be validated under VAL-006 before adoption. | ADR-0009 |
| AUT-004 | Session expiry, invalid credentials, loading and retry states MUST be handled. | ADR-0009 |
| AUT-005 | Logout/account switch MUST clear private runtime state. | ADR-0007 |
| CLT-003 | Referenced clients MUST NOT be deleted. | ADR-0004 |
| DSH-003 | Server aggregates MUST be owner-scoped. | ADR-0004 |
| DSH-005 | Independent query failures MUST preserve unaffected sections. | ADR-0003 |
| DEM-001 | Demo MUST use shared domain/UI and repository contracts, isolated versioned localStorage, no production Supabase dependency or writes. | ADR-0007 |
| DEM-002 | Seed fictional one account/business, eight clients, 24 quotes, 1–8 items, USD/EUR/GBP, relative dates. | ADR-0008 |
| DEM-003 | Reset preserves theme/language/FX and production data. | ADR-0008 |
| DEM-004 | Handle corruption/quota failures; no local migration requirement. | ADR-0008 |
| NAV-003 | Images MUST be optimized and noncritical assets lazy-loaded. | ADR-0021 |
| NAV-004 | Public landing and demo MUST work without a production backend. | ADR-0017 |
| PDF-001 | Saved quote preview and PDF MUST share a provider-neutral document model using saved quote and live client/business details. | ADR-0011 |
| PDF-004 | No separate print feature (REC-04). | ADR-0011 |
| QTE-004 | Confirm destructive actions. | ADR-0003 |
| PRD-002 | Authenticated behavior MUST be real, not stubbed. | ADR-0007 |
| PRD-004 | It MUST support real authenticated persistence and a safe public demo. | ADR-0007 |
| PRD-006 | No custom backend or paid infrastructure is permitted in P0. | ADR-0016 |
| TST-002 | Never use real customer data. | ADR-0014 |
| TST-003 | Stop and report security/data/finance failures; do not silently retry or alter protected checks. | ADR-0015 |
| QG-001 | VAL-012 must establish reference environment, dataset and methodology before affected acceptance. | ADR-0021 |
| TST-008 | Use synthetic deterministic data only. | ADR-0014 |
| TST-009 | Never use real customer data, secrets or production backups in tests. | ADR-0014 |
| TST-010 | Use separate A/B/anonymous contexts and known IDs for adversarial access. | ADR-0014 |
| TST-011 | Seed through controlled setup, assert using ordinary user permissions. | ADR-0014 |
| TST-012 | Keep tests independent; clean up only owned test resources. | ADR-0014 |
| TST-013 | Use UTC for dashboard createdAt boundaries. | ADR-0014 |
| TST-014 | Demo seed and reset must follow the product contract, not a substitute for test fixtures. | ADR-0014 |
| TST-015 | Expected outcomes MUST be derived independently from the approved financial specification, never from the implementation under test. | ADR-0015 |
| TST-016 | Record input, currency precision, intermediate gross/discount/net/subtotal/tax and final total, calculation method and review status. | ADR-0015 |
| TST-017 | F01–F08 in [financial calculations](../domain/financial-calculations.md) are candidate examples; the rounded-gross operand is owner-confirmed; storage/transport checks must be resolved before protected golden approval. | ADR-0015 |
| TST-018 | Do not silently freeze unresolved values. | ADR-0015 |
| TST-019 | Use independent decimal arithmetic or hand derivation; record evidence. | ADR-0015 |
| TST-020 | FX provider evidence must distinguish fixture responses from actual all-90-pair validation. | ADR-0010 |
| QTE-018 | Require unique quote number per owner. | ADR-0005 |
| QTE-021 | Allocate automatic QT-0001 sequence. | ADR-0005 |
| QTE-029 | Use stable item IDs. | ADR-0005 |
| QTE-030 | Store item order. | ADR-0005 |
| QTE-033 | Support mouse reorder. | ADR-0013 |
| QTE-034 | Support touch reorder. | ADR-0013 |
| QTE-035 | Support keyboard reorder. | ADR-0013 |
| QTE-036 | Provide move controls. | ADR-0013 |
| QTE-037 | Support None/Percentage/Fixed quote discount. | ADR-0006 |
| QTE-039 | Update totals immediately using shared exact rules. | ADR-0006 |
| QTE-040 | Guard unsaved navigation and unload. | ADR-0003 |
| QTE-041 | Duplicate with new ID and number. | ADR-0005 |
| QTE-050 | Restore URL state. | ADR-0003 |
| PRF-016 | Incomplete business details block PDF only. | ADR-0011 |
| PRF-017 | Persist light/dark preference per account. | ADR-0013 |
| PRF-018 | Persist EN/RU preference per account. | ADR-0013 |
| PRF-019 | Default theme to light. | ADR-0013 |
| PRF-020 | Default language to EN. | ADR-0013 |
| AUT-014 | Allow only safe returnTo. | ADR-0009 |
| AUT-015 | Prevent open redirects. | ADR-0009 |
| AUT-016 | Defer email verification and recovery to P1. | ADR-0009 |
| AUT-017 | Defer change email to P1. | ADR-0009 |
