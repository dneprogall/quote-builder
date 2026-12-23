---
id: EVID-M00-W3-PORTFOLIO-20261218
title: Portfolio checklist disposition review
type: evidence
status: Draft
scope: M00 / W3 / SRC-02
---
# Portfolio checklist review on 2026-12-18

The [register](../governance/consolidation-register.md) section 5 controls disposition. Each row below uses its SRC-02-ROW suffix from the [original crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md) and line number in the [original checklist](../reference/original-sources/Portfolio_Engineering_Requirements_Checklist_v2%282%29.md). The register retains selection and scope. An exclusion applies only to QuoteBuilder, even where another portfolio product has a checked requirement.

These manually selected links supplement historical candidates. They refer to the [draft matrix](../governance/requirements-traceability.md), [decision index](../decisions/README.md), [baseline](../governance/engineering-baseline.md), [validation register](../governance/open-items.md) and [task index](../implementation/task-index.md). A task is a proposed review point. It does not prove coverage or authorize execution. A dash records an exclusion. A blank review note leaves the register disposition unchanged.

The 200 source rows comprise 105 preserved, 19 amended, 6 consolidated, 4 deferred and 66 rejected entries. The source and register selection flags agree on all rows. The review does not establish atomic completeness, task readiness or test results.

## Features

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 094 | 12 | Light/dark themes | Preserved | DS-016 DS-018 PRF-019 |  |
| 095 | 13 | System theme | Rejected | — |  |
| 096 | 14 | Two languages without restart | Preserved | I18N-001 I18N-005 |  |
| 097 | 15 | Signup/signin/signout | Preserved | AUT-006 AUT-007 AUT-008 |  |
| 098 | 16 | Password recovery | Deferred | AUT-012 AUT-016 AUT-018 |  |
| 099 | 17 | Protected routes | Preserved | AUT-010 ARC-039 |  |
| 100 | 18 | Dashboard KPIs | Preserved | DSH-001 DSH-019 DSH-021 | Separate counts from monetary projections. |
| 101 | 19 | CRUD | Preserved | CLT-001 QTE-001 PRD-002 |  |
| 102 | 20 | Charts | Preserved | DSH-011 DSH-012 | Status donut and monthly chart. See CR-0006. |
| 103 | 21 | Profile | Preserved | PRF-002 PRF-010 PRF-021 |  |
| 104 | 22 | Settings | Preserved | PRF-004 PRF-005 PRF-017 PRF-018 |  |
| 105 | 23 | Debounced search | Preserved | CLT-021 ARC-125 |  |
| 106 | 24 | Multi-field filters | Preserved | QTE-046 ARC-095 |  |
| 107 | 25 | Sorting | Preserved | CLT-022 QTE-047 QTE-048 |  |
| 108 | 26 | Pagination or infinite scroll | Preserved | CLT-023 QTE-049 ARC-129 | Use paginated lists. |
| 109 | 27 | Forms and validation | Preserved | ARC-094 ARC-067 |  |
| 110 | 28 | File/avatar/document upload | Rejected | — |  |
| 111 | 29 | Toast/snackbar notifications | Preserved | PRD-011 PRD-012 A11Y-017 |  |
| 112 | 30 | Destructive confirmation | Preserved | CLT-017 QTE-004 |  |
| 113 | 31 | Bulk actions | Rejected | — |  |
| 114 | 32 | CSV/PDF export | Amended | PDF-001 PDF-003 | PDF only. CSV stays excluded. |
| 115 | 33 | CSV import | Rejected | — |  |
| 116 | 34 | Realtime updates | Rejected | — |  |
| 117 | 35 | Admin/User roles | Rejected | — |  |
| 118 | 36 | Activity log | Rejected | — |  |

## Architecture

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 119 | 39 | Strict TypeScript/minimal any | Preserved | ARC-010 |  |
| 120 | 40 | Feature modules | Preserved | ARC-001 ARC-004 |  |
| 121 | 41 | Container/presentational separation | Preserved | ARC-001 ARC-003 ARC-084 | Partial. Inspect presentation boundaries without imposing a naming convention. |
| 122 | 42 | Design system/reuse | Preserved | ARC-011 DS-009 |  |
| 123 | 43 | Client state | Preserved | ARC-097 |  |
| 124 | 44 | Separate server/UI state | Preserved | ARC-093 ARC-094 ARC-095 ARC-097 |  |
| 125 | 45 | Reusable hooks/services | Preserved | ARC-003 ARC-084 TST-027 | Partial. Review actual reuse prior to extracting a shared hook. |
| 126 | 46 | Dependency injection/interfaces | Amended | ARC-007 ARC-008 |  |
| 127 | 47 | BaaS adapters | Preserved | ARC-008 ARC-009 DB-006 |  |
| 128 | 48 | Central error handling | Preserved | ARC-018 ARC-019 ARC-081 |  |
| 129 | 49 | Lazy loading | Preserved | ARC-128 |  |
| 130 | 50 | Auth boundaries | Preserved | AUT-010 ARC-039 |  |
| 131 | 51 | Environment configuration/example | Preserved | ARC-104 ARC-124 |  |
| 132 | 52 | Shared utilities | Preserved | ARC-003 ARC-006 ARC-087 TST-046 | Inspect shared imports and utility tests. |
| 133 | 53 | Feature flags | Rejected | — |  |
| 134 | 54 | ADRs | Amended | ADR-0022 EBC-07 | Decision records are still proposed. |

## Design

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 135 | 57 | Design tokens | Preserved | DS-006 DS-016 DS-019 |  |
| 136 | 58 | Token themes | Preserved | DS-016 DS-017 DS-018 |  |
| 137 | 59 | Clear component hierarchy | Preserved | DS-006 DS-009 DS-011 |  |
| 138 | 60 | Reusable controls/dialogs | Preserved | DS-002 DS-012 | Inspect the component catalog before use. |
| 139 | 61 | Variants/sizes/states | Preserved | DS-002 DS-012 |  |
| 140 | 62 | Loading/skeleton | Preserved | UX-004 ARC-019 |  |
| 141 | 63 | Empty states | Preserved | ARC-019 PRD-001 |  |
| 142 | 64 | Error/retry | Preserved | ARC-019 ARC-126 |  |
| 143 | 65 | Inline validation | Preserved | PRD-001 A11Y-016 |  |
| 144 | 66 | Accessibility | Preserved | A11Y-002 A11Y-009 A11Y-015 | Include keyboard, labels and assistive technology. |
| 145 | 67 | Animations/microinteractions | Rejected | — |  |
| 146 | 68 | Optimistic UI | Rejected | — |  |
| 147 | 69 | Storybook | Preserved | DS-012 |  |
| 148 | 70 | Virtualized lists | Rejected | — |  |
| 149 | 71 | Drag and drop | Preserved | QTE-033 QTE-034 QTE-035 QTE-036 | Check accessible alternatives to dragging. |

## Data

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 150 | 74 | Managed BaaS only | Preserved | INF-024 ARC-051 |  |
| 151 | 75 | BaaS auth | Preserved | SEC-002 AUT-001 |  |
| 152 | 76 | Cloud database | Preserved | ARC-092 INF-023 VAL-001 | Hosted adoption requires separate approval. |
| 153 | 77 | Real CRUD | Preserved | PRD-002 TST-028 |  |
| 154 | 78 | BaaS access rules | Preserved | DB-047 DB-048 DB-049 |  |
| 155 | 79 | File storage | Rejected | — |  |
| 156 | 80 | Realtime subscriptions | Rejected | — |  |
| 157 | 81 | Query pagination | Preserved | ARC-129 CLT-023 QTE-049 |  |
| 158 | 82 | Network/auth/permission errors | Preserved | ARC-018 AUT-004 DB-015 | Exercise offline reads, expired sessions and denied writes separately. |
| 159 | 83 | Cancel/ignore stale requests | Preserved | ARC-125 |  |
| 160 | 84 | Limited retries | Amended | ARC-126 ARC-127 | Bound transient read retries. Never repeat unsafe writes. |
| 161 | 85 | Optimistic rollback | Rejected | — |  |
| 162 | 86 | Server cache | Preserved | ARC-093 ARC-035 ARC-038 |  |
| 163 | 87 | Mobile offline access | Rejected | — |  |
| 164 | 88 | Client and BaaS validation | Preserved | ARC-067 DB-019 DB-020 |  |
| 165 | 89 | Local data versioning/migrations | Amended | ARC-100 DEM-004 | Version the isolated demo store. No migration feature implied. |
| 166 | 90 | Safe demo data | Preserved | DEM-001 DEM-002 DEM-003 |  |

## Testing

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 167 | 93 | Unit tests | Preserved | TST-027 TST-036 |  |
| 168 | 94 | Component tests | Preserved | DS-002 TST-036 |  |
| 169 | 95 | Integration tests | Preserved | TST-025 TST-031 | Check application behavior with controlled failures. Test actual adapters separately. |
| 170 | 96 | E2E primary journey | Preserved | TST-034 |  |
| 171 | 97 | BaaS/API mocks | Preserved | TST-025 TST-028 | Doubles do not prove RLS. |
| 172 | 98 | Visual regression | Amended | UX-022 AGT-008 TASK-0035 | Partial. Visual references and protected regression baselines are separate approvals. |
| 173 | 99 | Automated accessibility | Amended | A11Y-006 A11Y-007 TASK-0144 | Use automated axe checks and manual review. |
| 174 | 100 | Performance regression tests | Consolidated | ARC-055 ARC-056 TASK-0147 | Release measurements and budgets suffice. No extra framework assumed. |
| 175 | 101 | Coverage reports | Preserved | TST-037 TST-004 TST-005 | Inspect per-module thresholds as well as both reports. |
| 176 | 102 | Error/empty/validation tests | Preserved | TST-036 |  |

## Performance

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 177 | 105 | Lazy loading | Preserved | ARC-128 |  |
| 178 | 106 | Code splitting | Preserved | ARC-128 ARC-119 ARC-120 |  |
| 179 | 107 | Measured memoization | Consolidated | ARC-055 ARC-056 | Conditional on measured benefit. |
| 180 | 108 | Virtualization | Rejected | — |  |
| 181 | 109 | Image optimization | Preserved | PRD-009 |  |
| 182 | 110 | Bundle analysis | Amended | ARC-119 ARC-120 | Inspect production chunks against both budgets. |
| 183 | 111 | Caching | Preserved | ARC-093 ARC-035 FX-009 |  |
| 184 | 112 | Debounce/throttle | Preserved | CLT-021 ARC-125 | Verify 300 ms client search and stale response handling. |
| 185 | 113 | Avoid redundant renders | Preserved | ARC-130 TASK-0147 | Profile representative interactions before optimizing. |
| 186 | 114 | Performance monitoring | Deferred | INF-021 QG-002 | Retain local measurement. |
| 187 | 115 | Before/after measurements in README | Rejected | — |  |

## Web

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 188 | 118 | Responsive layouts | Preserved | UX-006 A11Y-004 | Verify mobile, tablet and desktop at 200% text resize. |
| 189 | 119 | URL filters/sort/page | Preserved | ARC-095 ARC-034 |  |
| 190 | 120 | Restore list state | Preserved | CLT-024 QTE-050 |  |
| 191 | 121 | Unsaved change guard | Preserved | QTE-040 UX-003 | Check navigation and browser unload. |
| 192 | 122 | Keyboard/focus | Preserved | UX-008 A11Y-015 |  |
| 193 | 123 | Search race handling | Preserved | ARC-125 CLT-021 |  |
| 194 | 124 | Error boundaries | Preserved | ARC-131 TASK-0025 | Test scoped rendering failure separately from asynchronous errors. |
| 195 | 125 | Server-paginated table | Amended | ARC-129 | Use server-side pagination for applicable lists. |
| 196 | 126 | Data export/import | Amended | PDF-003 PRD-014 | PDF exception only. |
| 197 | 127 | Storybook visual states | Preserved | DS-012 |  |
| 198 | 128 | Web Vitals/Lighthouse | Preserved | ARC-116 ARC-117 ARC-118 VAL-012 | Distinguish lab reports from field p75. |

## Mobile

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 199 | 131 | Native navigation | Rejected | — |  |
| 200 | 132 | Deep linking | Rejected | — |  |
| 201 | 133 | Push notifications | Rejected | — |  |
| 202 | 134 | Local notifications | Rejected | — |  |
| 203 | 135 | Camera | Rejected | — |  |
| 204 | 136 | Photo picker | Rejected | — |  |
| 205 | 137 | Secure mobile storage | Rejected | — |  |
| 206 | 138 | Biometrics | Rejected | — |  |
| 207 | 139 | Local storage | Rejected | — |  |
| 208 | 140 | Network loss/recovery | Rejected | — |  |
| 209 | 141 | App lifecycle | Rejected | — |  |
| 210 | 142 | Runtime permissions | Rejected | — |  |
| 211 | 143 | Keyboard handling | Rejected | — |  |
| 212 | 144 | Safe areas | Rejected | — |  |
| 213 | 145 | Haptics | Rejected | — |  |
| 214 | 146 | Native share | Rejected | — |  |
| 215 | 147 | Universal/app links | Rejected | — |  |
| 216 | 148 | Background tasks | Rejected | — |  |
| 217 | 149 | Offline-first queue/sync | Rejected | — |  |
| 218 | 150 | Sync conflict resolution | Rejected | — |  |
| 219 | 151 | Geolocation/maps | Rejected | — |  |
| 220 | 152 | Large system font accessibility | Rejected | — |  |

## Delivery and security

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 221 | 155 | ESLint | Preserved | CI-040 |  |
| 222 | 156 | Prettier | Preserved | CI-041 |  |
| 223 | 157 | Strict TS | Preserved | ARC-010 |  |
| 224 | 158 | GitHub Actions | Preserved | CI-042 CI-015 |  |
| 225 | 159 | PR lint/type/tests | Preserved | CI-005 CI-022 CI-025 |  |
| 226 | 160 | Build check | Preserved | CI-019 TASK-0019 |  |
| 227 | 161 | Precommit hooks | Amended | CI-043 AGT-016 | Husky is selected. Validate compatibility before adoption. |
| 228 | 162 | Conventional Commits | Amended | CI-013 |  |
| 229 | 163 | Dependabot/Renovate | Amended | CI-044 | Tool choice and eligibility remain open. |
| 230 | 164 | Preview deployments | Preserved | ARC-090 ARC-102 VAL-008 | Demo only, verify absence of production auth and keys. |
| 231 | 165 | Mobile build checks | Rejected | — |  |
| 232 | 166 | Release workflow | Amended | REL-012 REL-013 REL-014 REL-024 | Require revision-bound authorization. |
| 233 | 167 | Env example/no secrets | Preserved | ARC-124 SEC-004 |  |
| 234 | 168 | Error monitoring | Deferred | ARC-022 INF-021 | Keep diagnostics local and sanitized. |
| 235 | 169 | Analytics | Deferred | INF-021 QG-002 | No external analytics in P0. |
| 236 | 170 | Secure tokens/sessions | Preserved | SEC-002 SEC-004 SEC-012 SEC-013 |  |
| 237 | 171 | BaaS access rules | Preserved | DB-047 DB-048 SEC-031 SEC-032 |  |
| 238 | 172 | XSS safe output | Preserved | SEC-008 SEC-009 SEC-023 |  |
| 239 | 173 | Untrusted input handling | Preserved | SEC-006 SEC-007 AGT-035 |  |

## Documentation

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 240 | 176 | README overview | Preserved | TASK-0011 TASK-0160 | Review actual public documentation before release. |
| 241 | 177 | Screenshots | Preserved | UX-024 NAV-001 | Require real synthetic application captures. |
| 242 | 178 | Stack | Preserved | TASK-0160 ADR-0002 | Review actual public documentation before release. |
| 243 | 179 | Architecture/folders | Preserved | TASK-0160 ARC-001 | Review actual public documentation before release. |
| 244 | 180 | Feature list | Preserved | TASK-0160 PRD-004 | Review actual public documentation before release. |
| 245 | 181 | Getting started | Preserved | TASK-0011 ARC-124 | Review actual public documentation before release. |
| 246 | 182 | Test instructions | Preserved | TASK-0011 TASK-0160 | Review actual public documentation before release. |
| 247 | 183 | CI/CD description | Preserved | TASK-0160 CI-042 | Review actual public documentation before release. |
| 248 | 184 | Decisions/tradeoffs | Preserved | TASK-0160 ADR-0022 | Review actual public documentation before release. |
| 249 | 185 | Known limitations | Preserved | TASK-0160 ARC-027 | Review actual public documentation before release. |
| 250 | 186 | Safe demo | Preserved | DEM-001 DEM-005 DEM-006 DEM-007 | Use isolated demo mode. |
| 251 | 187 | Public live demo | Preserved | NAV-004 REL-021 | Public URL and actual availability need authorized release evidence. |
| 252 | 188 | Mobile video/build | Rejected | — |  |
| 253 | 189 | GitHub badges | Rejected | — |  |
| 254 | 190 | English case study | Preserved | PRD-005 TASK-0160 | Review actual public documentation before release. |

## Advanced scope

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 255 | 193 | Admin/User roles | Rejected | — |  |
| 256 | 194 | Realtime sync | Rejected | — |  |
| 257 | 195 | Optimistic rollback | Rejected | — |  |
| 258 | 196 | Offline-first/conflicts | Rejected | — |  |
| 259 | 197 | Virtualization/measurements | Rejected | — |  |
| 260 | 198 | Complex forms/async validation | Rejected | — |  |
| 261 | 199 | CSV import/export | Rejected | — |  |
| 262 | 200 | Change history | Rejected | — |  |
| 263 | 201 | Feature flags | Rejected | — |  |
| 264 | 202 | Drag and drop | Preserved | QTE-033 QTE-034 QTE-035 QTE-036 | Same allocation as row 149. |
| 265 | 203 | File upload limits | Rejected | — |  |
| 266 | 204 | Accessibility audit | Amended | A11Y-007 TASK-0144 | Include manual review and documented remediation. |

## Technology

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 267 | 207 | Angular Signals | Rejected | — |  |
| 268 | 208 | NgRx | Rejected | — |  |
| 269 | 209 | RxJS | Rejected | — |  |
| 270 | 210 | React Zustand/Redux | Consolidated | ARC-097 ARC-035 | Zustand only for justified UI state. |
| 271 | 211 | TanStack Query | Preserved | ARC-093 |  |
| 272 | 212 | RTL | Amended | TST-025 VAL-005 | React Testing Library selected by amendment. |
| 273 | 213 | Expo/router | Rejected | — |  |
| 274 | 214 | RN Zustand/Redux | Rejected | — |  |
| 275 | 215 | RN Query | Rejected | — |  |
| 276 | 216 | AsyncStorage/SecureStore | Rejected | — |  |
| 277 | 217 | Ionic Angular/Capacitor | Rejected | — |  |
| 278 | 218 | Ionic Signals/RxJS | Rejected | — |  |
| 279 | 219 | Vitest/Playwright | Amended | TST-025 VAL-005 | Vitest and Playwright selected by amendment. |
| 280 | 220 | Mobile test stack | Rejected | — |  |
| 281 | 221 | Firebase Spark | Rejected | — |  |
| 282 | 222 | Supabase Free | Amended | INF-023 VAL-001 | Candidate under VAL-001. No hosted creation authority. |
| 283 | 223 | Appwrite Free | Rejected | — |  |

## Portfolio

| Row | Line | Subject | Disposition | Review links | Scope or evidence detail |
|---|---|---|---|---|---|
| 284 | 226 | Four small apps | Consolidated | PRD-008 | Only the QuoteBuilder application is in scope. |
| 285 | 227 | Two web apps | Consolidated | PRD-008 ADR-0002 | React allocation only. |
| 286 | 228 | Two mobile apps | Rejected | — |  |
| 287 | 229 | Distinct scenarios/minimal duplication | Preserved | TASK-0160 | Partial. Distinctness needs portfolio-wide comparison. |
| 288 | 230 | Managed backend only | Preserved | INF-024 ARC-092 |  |
| 289 | 231 | Free backend | Amended | INF-017 INF-001 | Zero cost includes usage. |
| 290 | 232 | Code quality over feature count | Preserved | PRD-013 |  |
| 291 | 233 | Public GitHub repos | Preserved | INF-026 VAL-003 | Repository visibility is distinct from control eligibility. |
| 292 | 234 | Shared BaaS across apps | Consolidated | PRD-008 PRD-010 | Require separate approval before sharing. |
| 293 | 235 | Separate BaaS per app | Rejected | — |  |

## Remaining checks

- Rows 121 and 125 need explicit architecture examples or verification in the relevant task. See [application architecture](../architecture/application-architecture.md) for permitted dependency directions.
- Rows 172 and 173 require actual approved visual baselines where applicable, plus automated and manual accessibility evidence. A palette reference alone cannot satisfy these checks.
- Rows 185 and 194 need evidence of render behavior and scoped recovery. Performance budget verification is subject to VAL-012.
- Rows 240–249 and 254 require a README and case-study content review. Confirm delivery timing in W5. TASK-0160 appears after the release tasks in the preliminary sequence.
- The excluded mobile section does not remove browser responsiveness, keyboard support, URL deep links or demo persistence. Exclusion of optimistic UI leaves confirmed writes and explicit conflict recovery intact.
- The [earlier portfolio review](M00-W3-local-review.md) identified scope questions for rows 285–293. CR-0005 resolves rounding only. Cross-application comparisons and actual provider controls remain unverified.

## Local verification on 2026-12-18

Planning and documentation review on macOS arm64. Git reported branch `master` at `918365067824cda2099e3a79430ed7edfa512cd3` with earlier W3 work present. The input matrix SHA-256 was `6c89f79615aa50b3d31f256b6841dfe5983059a1779033997118be9ee903172a`. The prior 842 entries were preserved. The only earlier matrix prose change reflects the current CR-0005 decision.

Passed: `git diff --check` and Python standard-library checks of 859 distinct matrix IDs, file and line bounds, 28 local documents and all 200 portfolio rows against the register and original checkbox positions. The first path check treated encoded parentheses as literal filename characters. Decoding Markdown paths resolved the discrepancy without changing the original file. All proposed links to requirement, task, baseline, validation and ADR identifiers in the portfolio table resolved.

Independent Decimal checks reproduced both CR-0005 examples, reversed group order, JPY and KWD ties, and the two-month rounding difference. The checks cover arithmetic examples only. No live rate lookup, real local database query, application test or release verification ran. RED is inapplicable to documentation. W3 remains open for partial mappings, queue classification, historical evidence, verification design and owner decisions.
