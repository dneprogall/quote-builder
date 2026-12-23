---
id: INDEX-TASKS
title: Task index
type: procedural
status: Draft
scope: M00 / W5
---
# Task index

This index alone records lifecycle status. On 2026-12-21 the owner accepted [EB-001](../governance/engineering-baseline.md) at `adf65d1`, confirmed W8 and directed entry into M01. M00 documentation outcomes were reconciled against the [W8 review](../evidence/M00-W8-review.md) and the owner confirmations for W1–W8. Task Complete here covers the reviewed planning deliverables only. No merge, product behavior or later validation is inferred.

Use the [graph](dependency-graph.md) for hard prerequisites, [allocation](requirement-allocation-review.md) for the full scope and verification methods, and [integration register](integration-register.md) for validation timing and cross-feature checks. The last column summarizes a check derived from the existing scope. It does not replace the complete criteria, task specification, DoR or owner authorization. Implementations need RED/GREEN as applicable. Verification tasks exercise existing behavior and cannot authorize missing production work.

| ID | Milestone | Outcome | Type | Status | Spike references | Acceptance observation |
|---|---|---|---|---|---|---|
| TASK-0001 | M00 | Source consolidation | Documentation | Task Complete | — | Compare source counts, hashes and exclusions to the archived crosswalk. |
| TASK-0002 | M00 | Specification consolidation | Documentation | Task Complete | — | Trace approved amendments and conflicts to the canonical specifications. |
| TASK-0003 | M00 | Traceability remediation | Documentation | Task Complete | — | Reconcile every source disposition and parent with the active matrix. |
| TASK-0004 | M00 | Provider eligibility plans | Documentation | Task Complete | SPK-01 SPK-02 SPK-03 | Verify free plans and record actual sandbox enforcement under SPK-01–03. |
| TASK-0005 | M00 | Task inventory and DAG | Documentation | Task Complete | — | Check task coverage, integration boundaries and cycle-free prerequisites. |
| TASK-0006 | M00 | Agent instructions and dry run | Documentation | Task Complete | — | Run all ten dry runs and inspect actual context paths and stop decisions. |
| TASK-0007 | M00 | M01 readiness review | Documentation | Task Complete | — | Review each M01 specification against DoR and report outstanding gates. |
| TASK-0008 | M00 | Baseline acceptance | Documentation | Task Complete | — | Present dated EBC evidence and require an explicit owner decision on EB-001. |
| TASK-0009 | M01 | Runtime validation | Spike | Task Complete | SPK-04 | Record actual runtime, OS, pnpm and clean install compatibility. |
| TASK-0010 | M01 | Core dependency validation | Spike | Task Complete | SPK-05 | Verify exact pins, peer resolution, licenses, security and frozen build. |
| TASK-0011 | M01 | Repository and MIT license | Implementation | Task Complete | — | Inspect MIT attribution to dneprogall, single repository and pinned lockfile. |
| TASK-0012 | M01 | Strict TypeScript and Vite | Implementation | Task Complete | — | Typecheck and build the minimal React entry from a clean install. |
| TASK-0013 | M01 | Lint and formatting | Implementation | Task Complete | — | Demonstrate formatting, lint and staged hook failure detection. |
| TASK-0014 | M01 | Architecture boundary checks | Implementation | Task Complete | — | Prove rejection of a forbidden import and cycle with controlled fixtures. |
| TASK-0015 | M01 | Unit test harness | Implementation | Task Complete | — | Demonstrate meaningful RED and GREEN, line and branch reports and module classification. |
| TASK-0016 | M01 | Browser test harness | Implementation | Task Complete | — | Launch a deterministic local Chromium smoke and observe failure reporting. |
| TASK-0017 | M01 | Local database CI spike | Spike | Task Complete | SPK-06 | Prove local Docker startup in CI and refusal of a nonlocal target. |
| TASK-0018 | M01 | Local migration harness | Implementation | Task Complete | — | Replay local migrations on synthetic data and compare regenerated types. |
| TASK-0019 | M01 | Protected CI quality gate | Implementation | Task Complete | — | Demonstrate protected main, least privilege and failed, missing, skipped and cancelled upstream jobs blocking merge. |
| TASK-0020 | M01 | Foundation exit review | Verification | Planned | — | Review pinned foundation evidence and real DB CI against Gate B. |
| TASK-0021 | M02 | Mode composition | Implementation | Planned | — | Switch runtime and inspect selected ports without silent fallback. |
| TASK-0022 | M02 | Router and public routes | Implementation | Planned | — | Exercise public entry, invalid mode, deep links and not-found navigation. |
| TASK-0023 | M02 | Protected route shell | Implementation | Planned | — | Test pending, denied and allowed access against the shell contract. |
| TASK-0024 | M02 | Query isolation | Implementation | Planned | — | Compare mode and owner keys, late results, cancellation and write retries. |
| TASK-0025 | M02 | Error boundaries | Implementation | Planned | — | Inject boundary and mutation failures and inspect localized feedback and sanitized diagnostics. |
| TASK-0026 | M02 | Configuration validation | Implementation | Planned | — | Reject invalid private configuration while public routes remain available. |
| TASK-0027 | M02 | Design tokens | Implementation | Planned | — | Inspect semantic colors, spacing, typography and icon usage in both themes. |
| TASK-0028 | M02 | Theme switching | Implementation | Planned | — | Toggle light and dark explicitly and verify initial light selection. |
| TASK-0029 | M02 | Language switching | Implementation | Planned | — | Switch EN/RU and check metadata, formatting and initial English selection. |
| TASK-0030 | M02 | Responsive navigation | Implementation | Planned | — | Verify mode links, focus and the persistent demo warning at narrow widths. |
| TASK-0031 | M02 | Form primitives | Implementation | Planned | — | Exercise raw drafts, labels, errors and keyboard input in shared controls. |
| TASK-0032 | M02 | Dialog primitives | Implementation | Planned | — | Test focus entry, trap, return and cancellation without mutation. |
| TASK-0033 | M02 | Storybook setup | Implementation | Planned | — | Build stories for used primitives with state and keyboard examples. |
| TASK-0034 | M02 | Accessibility checks | Implementation | Planned | — | Run automated and manual component checks and preserve failures. |
| TASK-0035 | M02 | Visual reference review | Verification | Planned | — | Record owner approval of Dashboard and Quotes List in both themes before dependent UI. |
| TASK-0036 | M02 | Shell exit review | Verification | Planned | — | Review shell states, component evidence and routing integration. |
| TASK-0037 | M03 | Password change spike | Spike | Planned | SPK-07 | Demonstrate secure password change and failure handling without SMTP. |
| TASK-0038 | M03 | Auth schema and policies | Implementation | Planned | — | Verify identity-bound profile constraints, RLS and grants in the creating migration. |
| TASK-0039 | M03 | Auth adapter | Implementation | Planned | — | Map auth session and failures without exposing provider details. |
| TASK-0040 | M03 | Session lifecycle | Implementation | Planned | — | Simulate restoration, expiry and late results after account change. |
| TASK-0041 | M03 | Sign up | Implementation | Planned | — | Exercise warning, signup, failure and initialized profile. |
| TASK-0042 | M03 | Sign in | Implementation | Planned | — | Test accepted and rejected credentials with localized errors. |
| TASK-0043 | M03 | Sign out and cache cleanup | Implementation | Planned | — | Sign out and verify private data, search references and late responses stay cleared. |
| TASK-0044 | M03 | Protected navigation | Implementation | Planned | — | Reject unsafe redirects and verify return to an authorized destination. |
| TASK-0045 | M03 | Password change | Implementation | Planned | — | Test password changes with fresh and expired sessions on local auth. |
| TASK-0046 | M03 | Profile initialization | Implementation | Planned | — | Repeat initialization and verify existing profile choices survive. |
| TASK-0047 | M03 | Profile repository | Implementation | Planned | — | Race two profile updates and verify version and owner checks. |
| TASK-0048 | M03 | Profile validation | Implementation | Planned | — | Exercise valid, blank, invalid and overlength business fields. |
| TASK-0049 | M03 | Business settings form | Implementation | Planned | — | Save settings, preserve edits on failure and keep account email read-only. |
| TASK-0050 | M03 | Preferences persistence | Implementation | Planned | — | Switch accounts and sign out while a preference save is pending. |
| TASK-0051 | M03 | Auth integration checkpoint | Verification | Planned | — | Trace local signup, settings, protected routes and logout including failure recovery. |
| TASK-0052 | M04 | Client domain validation | Implementation | Planned | — | Verify required fields, lengths, contact rules and optional clearing. |
| TASK-0053 | M04 | Client migration and RLS | Implementation | Planned | — | Inspect local owner isolation, UUID, version and grants on creation. |
| TASK-0054 | M04 | Client repository contracts | Implementation | Planned | — | Specify observable CRUD, search, conflict and owner error cases. |
| TASK-0055 | M04 | Client adapter | Implementation | Planned | — | Run the client contract against real local Supabase and inspect transport privacy. |
| TASK-0056 | M04 | Client query hooks | Implementation | Planned | — | Verify invalidation after confirmed writes and isolation of stale reads. |
| TASK-0057 | M04 | Client list URL state | Implementation | Planned | — | Round-trip list state and opaque search references including unresolved tokens. |
| TASK-0058 | M04 | Client search sort pagination | Implementation | Planned | — | Compare literal search, multilingual sorting and stable page boundaries. |
| TASK-0059 | M04 | Client creation | Implementation | Planned | — | Create through the responsive dialog and verify duplicate names and errors. |
| TASK-0060 | M04 | Client editing | Implementation | Planned | — | Race edits and retain the unsaved draft on conflict. |
| TASK-0061 | M04 | Client details | Implementation | Planned | — | Check owner-scoped details, missing record and navigation back to list. |
| TASK-0062 | M04 | Client deletion | Implementation | Planned | — | Cancel deletion and reject stale confirmation for unreferenced clients. |
| TASK-0063 | M04 | Client integration review | Verification | Planned | — | Verify client journeys on local data and identify the later FK and related-quote checks. |
| TASK-0064 | M05 | Independent financial golden cases | Implementation | Planned | — | Independently derive and review protected F01–F08 expectations before implementation. |
| TASK-0065 | M05 | Decimal transport spike | Spike | Planned | SPK-08 | Round-trip maximum and fractional values and reject raw excess scale on local RPC. |
| TASK-0066 | M05 | Demo locking spike | Spike | Planned | SPK-11 | Race browser tabs including reset and fail safely without lock support. |
| TASK-0067 | M05 | Currency metadata | Implementation | Planned | — | Verify all ten currencies and their minor units. |
| TASK-0068 | M05 | Quantity and price validation | Implementation | Planned | — | Reject invalid decimal syntax, bounds and excess scale without coercing drafts. |
| TASK-0069 | M05 | Line calculations | Implementation | Planned | — | Compare gross, discount on rounded gross and net with independent vectors. |
| TASK-0070 | M05 | Quote discount calculation | Implementation | Planned | — | Compare subtotal and all quote discount modes including excessive fixed values. |
| TASK-0071 | M05 | Tax and total calculation | Implementation | Planned | — | Verify taxable base, tax, savings and final total at approved boundaries. |
| TASK-0072 | M05 | Finance property tests | Implementation | Planned | — | Test invariants at zero, maxima and half steps against independent expectations. |
| TASK-0073 | M05 | Finance coverage gate | Verification | Planned | — | Check finance branch coverage of at least 95% and protected vectors. |
| TASK-0074 | M05 | Quote schema | Implementation | Planned | — | Test owner-number uniqueness and same-owner client FK with restricted delete. |
| TASK-0075 | M05 | Quote item schema | Implementation | Planned | — | Check item identity, position constraints and cascade under owner isolation. |
| TASK-0076 | M05 | Owner counter | Implementation | Planned | — | Race automatic numbering and manual collisions and check rollback and reuse. |
| TASK-0077 | M05 | Quote RLS and grants | Implementation | Planned | — | Audit grants, policies, parent-derived access and direct write denial across relations. |
| TASK-0078 | M05 | Atomic save RPC | Implementation | Planned | — | Verify caller validation and one atomic header, items, counter and version transition. |
| TASK-0079 | M05 | Concurrency and rollback tests | Implementation | Planned | — | Race stale updates and inject mid-save failure to inspect complete rollback. |
| TASK-0080 | M05 | Quote transport mapping | Implementation | Planned | — | Reject malformed persisted values and preserve decimal strings and calendar dates. |
| TASK-0081 | M05 | Quote repository contracts | Implementation | Planned | — | Define observable aggregate results, read ordering and version conflict cases. |
| TASK-0082 | M05 | Finance persistence checkpoint | Verification | Planned | — | Compare domain vectors with actual RPC readback and review lock feasibility. |
| TASK-0083 | M06 | Quote list query | Implementation | Planned | — | Exercise owner filters, literal search and paging before rendering a list. |
| TASK-0084 | M06 | Quote list URL state | Implementation | Planned | — | Restore filters and search safely and verify page resets and defaults. |
| TASK-0085 | M06 | Currency-safe total sorting | Implementation | Planned | — | Allow amount ordering only in one currency and check stable ties. |
| TASK-0086 | M06 | Quote details | Implementation | Planned | — | Open a saved quote with live client data and verify foreign IDs fail safely. |
| TASK-0087 | M06 | Editor form model | Implementation | Planned | — | Test required fields, raw drafts, calendar defaults and incomplete item state. |
| TASK-0088 | M06 | Profile defaults | Implementation | Planned | — | Create from current profile defaults without overwriting existing quotes. |
| TASK-0089 | M06 | Client selection | Implementation | Planned | — | Require a valid owned client and handle disappearance. |
| TASK-0090 | M06 | Inline client creation | Implementation | Planned | — | Select an inline creation without saving the quote. |
| TASK-0091 | M06 | Line editing | Implementation | Planned | — | Exercise item limits, identity and raw numeric edits. |
| TASK-0092 | M06 | Line reorder | Implementation | Planned | — | Reorder by mouse, touch and keyboard and verify persisted positions and announcements. |
| TASK-0093 | M06 | Discount controls | Implementation | Planned | — | Switch discount modes and surface invalid amounts. |
| TASK-0094 | M06 | Tax controls | Implementation | Planned | — | Verify profile tax initialization and rate bounds. |
| TASK-0095 | M06 | Currency change | Implementation | Planned | — | Cancel unchanged or confirm rounding and revalidation without FX or implicit save. |
| TASK-0096 | M06 | Derived totals | Implementation | Planned | — | Compare immediate derived totals with the approved financial engine. |
| TASK-0097 | M06 | Dirty navigation guard | Implementation | Planned | — | Cancel navigation and retain draft, then verify deliberate discard. |
| TASK-0098 | M06 | Save snapshot and concurrency | Implementation | Planned | — | Delay and fail saves to check snapshot isolation, invalidation and unknown outcomes. |
| TASK-0099 | M06 | Create quote | Implementation | Planned | — | Save a new Draft and verify confirmed identity, number and detail navigation. |
| TASK-0100 | M06 | Update quote | Implementation | Planned | — | Edit a saved quote and verify optimistic conflict recovery and date preservation. |
| TASK-0101 | M06 | Duplicate quote | Implementation | Planned | — | Compare source and duplicate for fresh IDs, dates, status, pricing and unchanged source. |
| TASK-0102 | M06 | Delete quote | Implementation | Planned | — | Reject stale deletion and verify cascade only after confirmed success. |
| TASK-0103 | M06 | Status changes | Implementation | Planned | — | Check explicit status transitions, stale same-status requests and version effects. |
| TASK-0104 | M06 | Related quotes | Implementation | Planned | — | Verify related quotes refresh after changes for the correct client. |
| TASK-0105 | M06 | Referenced client deletion | Implementation | Planned | — | Race deletion with a new reference and verify FK restriction and user feedback. |
| TASK-0106 | M06 | Quote integration checkpoint | Verification | Planned | — | Exercise creation, editing, duplication and management including cross-feature invalidations. |
| TASK-0107 | M07 | PDF renderer spike | Spike | Planned | SPK-10 | Inspect a real A4 multipage artifact with selectable EN/RU text. |
| TASK-0108 | M07 | Document model | Implementation | Planned | — | Build from confirmed quote and live client and business fields, excluding forbidden data. |
| TASK-0109 | M07 | Business eligibility | Implementation | Planned | — | Check missing name or email blocks export without blocking quote saves. |
| TASK-0110 | M07 | Preview rendering | Implementation | Planned | — | Render the saved preview and compare it with the shared model after draft edits. |
| TASK-0111 | M07 | Document localization | Implementation | Planned | — | Check independent PDF language, dates, fonts and currency formatting. |
| TASK-0112 | M07 | PDF pagination | Implementation | Planned | — | Inspect repeated headers, long content, page breaks and light output. |
| TASK-0113 | M07 | Demo disclaimer | Implementation | Planned | — | Verify the disclaimer appears only on demo documents. |
| TASK-0114 | M07 | Filename generation | Implementation | Planned | — | Test Unicode sanitization, fallback and demo prefix without changing stored numbers. |
| TASK-0115 | M07 | Save and export | Implementation | Planned | — | Fail validation, save and rendering separately and check retained revisions. |
| TASK-0116 | M07 | PDF integration checkpoint | Verification | Planned | — | Compare actual artifacts and preview including dirty and clean export paths. |
| TASK-0117 | M08 | FX coverage spike | Spike | Planned | SPK-09 | Record dated browser evidence for all 90 directed pairs without reciprocal assumptions. |
| TASK-0118 | M08 | FX adapter | Implementation | Planned | — | Validate provider dates and positive exact rates and inspect public-only requests. |
| TASK-0119 | M08 | FX cache | Implementation | Planned | — | Test the 24-hour boundary, stale fallback and regressing effective dates. |
| TASK-0120 | M08 | FX failure handling | Implementation | Planned | — | Show editor and detail approximations without changing originals. Simulate stale and missing rates. |
| TASK-0121 | M08 | Dashboard aggregate contracts | Implementation | Planned | — | Implement owner-scoped aggregate contracts and verify UTC filtering and exact groups on local data. |
| TASK-0122 | M08 | Dashboard queries | Implementation | Planned | — | Inject one failed query and retain unaffected dashboard sections. |
| TASK-0123 | M08 | Period filter | Implementation | Planned | — | Check all intervals, 30-day default and shared UTC timestamp across sections. |
| TASK-0124 | M08 | KPI cards | Implementation | Planned | — | Verify six KPIs, final rounding, missing-rate behavior and Create Quote entry. |
| TASK-0125 | M08 | Status chart | Implementation | Planned | — | Compare status counts with the accessible chart alternative. |
| TASK-0126 | M08 | Monthly chart | Implementation | Planned | — | Verify partial months, gaps, genuine zero, empty range and unavailable values. |
| TASK-0127 | M08 | Recent quotes | Implementation | Planned | — | Verify five most recently created eligible quotes and correct links. |
| TASK-0128 | M08 | Dashboard and FX checkpoint | Verification | Planned | — | Check dashboard, editor and details projections against original amounts and unchanged PDFs. |
| TASK-0129 | M09 | Demo storage schema | Implementation | Planned | — | Test version, corrupt state, quota and atomic storage failure across tabs. |
| TASK-0130 | M09 | Demo seed | Implementation | Planned | — | Inspect fictional account, eight clients, 24 quotes, item bounds, currencies and relative dates. |
| TASK-0131 | M09 | Demo client adapter | Implementation | Planned | — | Compare client CRUD, filtering and deletion conflicts with production contracts. |
| TASK-0132 | M09 | Demo quote adapter | Implementation | Planned | — | Compare numbering, item order, versioning, totals and aggregate reads across modes. |
| TASK-0133 | M09 | Demo profile adapter | Implementation | Planned | — | Check browser-local preferences and profile behavior without private writes. |
| TASK-0134 | M09 | Demo reset | Implementation | Planned | — | Race reset with edits and creates, cancel, then check invalidation and stale draft protection. |
| TASK-0135 | M09 | Mode isolation regression | Verification | Planned | — | Inspect network, caches, public preferences and reset isolation between runtimes. |
| TASK-0136 | M09 | Landing content | Implementation | Planned | — | Check public content, demo and auth entry points in both languages. |
| TASK-0137 | M09 | Landing screenshot optimization | Implementation | Planned | — | Optimize real synthetic screens and prepare the English case study and README for Gate C. |
| TASK-0138 | M09 | Demo integration checkpoint | Verification | Planned | — | Complete the reviewer journey through export and reset without production access. |
| TASK-0139 | M10 | Full contract suite | Implementation | Planned | — | Run shared observable cases on real local Supabase and browser storage. |
| TASK-0140 | M10 | Cross-account isolation | Verification | Planned | — | Exercise A, B and anonymous access, known IDs, grants, RPC and foreign keys. |
| TASK-0141 | M10 | Finance regression | Verification | Planned | — | Repeat independent financial regressions across persistence and demo. |
| TASK-0142 | M10 | Browser matrix | Implementation | Planned | — | Run all applicable journeys with recovery and browser evidence. |
| TASK-0143 | M10 | Responsive audit | Verification | Planned | — | Inspect layouts, long Russian text, touch and both themes at required widths. |
| TASK-0144 | M10 | Accessibility audit | Verification | Planned | — | Record automated and manual WCAG checks including focus, reflow and assistive technology. |
| TASK-0145 | M10 | PDF artifact review | Verification | Planned | — | Inspect actual saved PDFs for selectable text, exclusions, layout and privacy. |
| TASK-0146 | M10 | Performance methodology spike | Spike | Planned | SPK-16 | Record approved device, browser, network, data and repeatable measurement boundaries. |
| TASK-0147 | M10 | Performance budgets | Implementation | Planned | — | Measure optimized local budgets and record field evidence or permitted absence separately. |
| TASK-0148 | M10 | Dependency security review | Verification | Planned | — | Inspect exact dependency versions, licenses, advisories and unresolved severity decisions. |
| TASK-0149 | M10 | Test integrity audit | Verification | Planned | — | Review protected changes, coverage classification, exceptions and revision-bound evidence. |
| TASK-0150 | M10 | System exit review | Verification | Planned | — | Present Gate C evidence including documentation, remaining risks and the owner decision. |
| TASK-0151 | M11 | Hosting eligibility confirmation | Verification | Planned | — | Recheck current quotas, headroom, terms and zero-cost target before provider reliance. |
| TASK-0152 | M11 | SPA routing spike | Spike | Planned | SPK-12 | Inspect deep links, unknown routes, missing asset bodies and headers on authorized hosting. |
| TASK-0153 | M11 | Preview isolation spike | Spike | Planned | SPK-13 | Inspect preview routes, bundle, headers and network for demo-only access. |
| TASK-0154 | M11 | Backup restore spike | Spike | Planned | SPK-14 | Verify a synthetic encrypted restore in isolation and recheck current scope before any risky operation. |
| TASK-0155 | M11 | Release metadata spike | Spike | Planned | SPK-15 | Rehearse immutable metadata and artifact identity without premature stable tagging. |
| TASK-0156 | M11 | Release candidate verification | Verification | Planned | — | Verify the exact main revision, artifact, recovery plan and authorizations before deployment. |
| TASK-0157 | M11 | Authorized deployment | Implementation | Planned | — | Check authorized target and backup, verify applicable migrations and deploy only the selected artifact. |
| TASK-0158 | M11 | Production smoke | Verification | Planned | — | Record synthetic production smoke for the exact revision and stop on failures. |
| TASK-0159 | M11 | Stable release acceptance | Verification | Planned | — | Verify smoke, immutable tag and explicit owner acceptance of release. |
| TASK-0160 | M11 | Portfolio evidence | Documentation | Planned | — | Review sanitized README, screenshots, limitations and separate portfolio acceptance. |
