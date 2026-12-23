---
id: PLAN-DEPENDENCIES
title: Dependency graph
type: procedural
status: Draft
scope: M00 / W5
---
# Dependency graph

This is the sole hard dependency list. Each row requires all direct inputs in its second column, including their transitive inputs. Read from input to consumer. The [index](task-index.md) defines each deliverable. Numeric order is for lookup only. The third column names the input outcomes in matching order. An empty input list does not grant permission.

Use [milestones](milestones.md) for planning order and the [integration register](integration-register.md) for external decisions, validation timing and evidence. Dependencies are necessary but insufficient. Owner acceptance, authorized scope, the earliest applicable gate and WIP limits apply even where independent branches exist. An exit review consumes the evidence of its milestone. Recheck affected results on the final integration revision.

## Ordering decisions

- W3 traceability and W4 provider research both use the consolidated specifications. W5 needs both outputs. EB-001 precedes ordinary M01 work. Separately authorized early research can supply evidence without making later implementation a baseline prerequisite.
- M01 unit and browser harnesses consume the minimal build separately. The local database spike needs the pinned foundation and its own authorized CI environment. It precedes the migration harness. Gate B needs all these paths.
- Mode selection consumes validated configuration. Session enforcement adds real authentication to the earlier shell. A client details view can exist before related quotes. Test the restricted delete after the quote foreign key exists.
- Financial expectations precede the engine. The quote port in TASK-0081 precedes the RPC and adapter. Create RLS and grants with each relation, including counters. TASK-0077 verifies the combined policy surface before RPC exposure. The editor consumes the reviewed finance and persistence boundary.
- Keep renderer feasibility separate from model assembly. Localize the shared model before checking preview and pagination. Rate coverage gates provider use. Integrate approximate editor and details projections in M08 after the original-value workflows.
- Keep system tests independent where possible. Gate C collects their evidence. A release candidate needs Gate C, hosting, preview, recovery and metadata evidence. Only an authorized deployment can supply production smoke evidence.

## Direct inputs

| Task | Hard prerequisites | Required outcomes |
|---|---|---|
| TASK-0001 | — | Source inventory and owner scope |
| TASK-0002 | TASK-0001 | Source consolidation |
| TASK-0003 | TASK-0002 | Specification consolidation |
| TASK-0004 | TASK-0002 | Specification consolidation |
| TASK-0005 | TASK-0003, TASK-0004 | Traceability remediation, Provider eligibility plans |
| TASK-0006 | TASK-0005 | Task inventory and DAG |
| TASK-0007 | TASK-0006 | Agent instructions and dry run |
| TASK-0008 | TASK-0007 | M01 readiness review |
| TASK-0009 | TASK-0008 | Baseline acceptance |
| TASK-0010 | TASK-0009 | Runtime validation |
| TASK-0011 | TASK-0010 | Core dependency validation |
| TASK-0012 | TASK-0011 | Repository and MIT license |
| TASK-0013 | TASK-0012 | Strict TypeScript and Vite |
| TASK-0014 | TASK-0013 | Lint and formatting |
| TASK-0015 | TASK-0012 | Strict TypeScript and Vite |
| TASK-0016 | TASK-0012 | Strict TypeScript and Vite |
| TASK-0017 | TASK-0011 | Repository and MIT license |
| TASK-0018 | TASK-0017 | Local database CI spike |
| TASK-0019 | TASK-0014, TASK-0015, TASK-0016, TASK-0018 | Architecture boundary checks, Unit test harness, Browser test harness, Local migration harness |
| TASK-0020 | TASK-0019 | Protected CI quality gate |
| TASK-0021 | TASK-0026 | Configuration validation |
| TASK-0022 | TASK-0021 | Mode composition |
| TASK-0023 | TASK-0022 | Router and public routes |
| TASK-0024 | TASK-0021 | Mode composition |
| TASK-0025 | TASK-0031 | Form primitives |
| TASK-0026 | TASK-0020 | Foundation exit review |
| TASK-0027 | TASK-0020 | Foundation exit review |
| TASK-0028 | TASK-0027 | Design tokens |
| TASK-0029 | TASK-0020 | Foundation exit review |
| TASK-0030 | TASK-0022, TASK-0028, TASK-0031 | Router and public routes, Theme switching, Form primitives |
| TASK-0031 | TASK-0027, TASK-0029 | Design tokens, Language switching |
| TASK-0032 | TASK-0031 | Form primitives |
| TASK-0033 | TASK-0032 | Dialog primitives |
| TASK-0034 | TASK-0033 | Storybook setup |
| TASK-0035 | TASK-0027 | Design tokens |
| TASK-0036 | TASK-0023, TASK-0024, TASK-0025, TASK-0030, TASK-0034, TASK-0035 | Protected route shell, Query isolation, Error boundaries, Responsive navigation, Accessibility checks, Visual reference review |
| TASK-0037 | TASK-0020 | Foundation exit review |
| TASK-0038 | TASK-0037 | Password change spike |
| TASK-0039 | TASK-0026, TASK-0037 | Configuration validation, Password change spike |
| TASK-0040 | TASK-0024, TASK-0039 | Query isolation, Auth adapter |
| TASK-0041 | TASK-0031, TASK-0039, TASK-0046 | Form primitives, Auth adapter, Profile initialization |
| TASK-0042 | TASK-0031, TASK-0039 | Form primitives, Auth adapter |
| TASK-0043 | TASK-0040 | Session lifecycle |
| TASK-0044 | TASK-0023, TASK-0040 | Protected route shell, Session lifecycle |
| TASK-0045 | TASK-0031, TASK-0039 | Form primitives, Auth adapter |
| TASK-0046 | TASK-0038 | Auth schema and policies |
| TASK-0047 | TASK-0024, TASK-0046 | Query isolation, Profile initialization |
| TASK-0048 | TASK-0020 | Foundation exit review |
| TASK-0049 | TASK-0031, TASK-0047, TASK-0048 | Form primitives, Profile repository, Profile validation |
| TASK-0050 | TASK-0028, TASK-0029, TASK-0047 | Theme switching, Language switching, Profile repository |
| TASK-0051 | TASK-0036, TASK-0041, TASK-0042, TASK-0043, TASK-0044, TASK-0045, TASK-0049, TASK-0050 | Shell exit review, Sign up, Sign in, Sign out and cache cleanup, Protected navigation, Password change, Business settings form, Preferences persistence |
| TASK-0052 | TASK-0020 | Foundation exit review |
| TASK-0053 | TASK-0020 | Foundation exit review |
| TASK-0054 | TASK-0052 | Client domain validation |
| TASK-0055 | TASK-0053, TASK-0054 | Client migration and RLS, Client repository contracts |
| TASK-0056 | TASK-0024, TASK-0055 | Query isolation, Client adapter |
| TASK-0057 | TASK-0022 | Router and public routes |
| TASK-0058 | TASK-0031, TASK-0056, TASK-0057 | Form primitives, Client query hooks, Client list URL state |
| TASK-0059 | TASK-0032, TASK-0056 | Dialog primitives, Client query hooks |
| TASK-0060 | TASK-0032, TASK-0056 | Dialog primitives, Client query hooks |
| TASK-0061 | TASK-0022, TASK-0031, TASK-0056 | Router and public routes, Form primitives, Client query hooks |
| TASK-0062 | TASK-0032, TASK-0056 | Dialog primitives, Client query hooks |
| TASK-0063 | TASK-0058, TASK-0059, TASK-0060, TASK-0061, TASK-0062 | Client search sort pagination, Client creation, Client editing, Client details, Client deletion |
| TASK-0064 | TASK-0020 | Foundation exit review |
| TASK-0065 | TASK-0020 | Foundation exit review |
| TASK-0066 | TASK-0020 | Foundation exit review |
| TASK-0067 | TASK-0064 | Independent financial golden cases |
| TASK-0068 | TASK-0067 | Currency metadata |
| TASK-0069 | TASK-0068 | Quantity and price validation |
| TASK-0070 | TASK-0069 | Line calculations |
| TASK-0071 | TASK-0070 | Quote discount calculation |
| TASK-0072 | TASK-0071 | Tax and total calculation |
| TASK-0073 | TASK-0072 | Finance property tests |
| TASK-0074 | TASK-0053, TASK-0065 | Client migration and RLS, Decimal transport spike |
| TASK-0075 | TASK-0074 | Quote schema |
| TASK-0076 | TASK-0074 | Quote schema |
| TASK-0077 | TASK-0075, TASK-0076 | Quote item schema, Owner counter |
| TASK-0078 | TASK-0077, TASK-0081 | Quote RLS and grants, Quote repository contracts |
| TASK-0079 | TASK-0078 | Atomic save RPC |
| TASK-0080 | TASK-0078 | Atomic save RPC |
| TASK-0081 | TASK-0068 | Quantity and price validation |
| TASK-0082 | TASK-0066, TASK-0073, TASK-0079, TASK-0080 | Demo locking spike, Finance coverage gate, Concurrency and rollback tests, Quote transport mapping |
| TASK-0083 | TASK-0024, TASK-0082 | Query isolation, Finance persistence checkpoint |
| TASK-0084 | TASK-0022, TASK-0031, TASK-0035 | Router and public routes, Form primitives, Visual reference review |
| TASK-0085 | TASK-0083, TASK-0084 | Quote list query, Quote list URL state |
| TASK-0086 | TASK-0022, TASK-0031, TASK-0055, TASK-0082 | Router and public routes, Form primitives, Client adapter, Finance persistence checkpoint |
| TASK-0087 | TASK-0031, TASK-0082 | Form primitives, Finance persistence checkpoint |
| TASK-0088 | TASK-0047, TASK-0087 | Profile repository, Editor form model |
| TASK-0089 | TASK-0056, TASK-0087 | Client query hooks, Editor form model |
| TASK-0090 | TASK-0059, TASK-0089 | Client creation, Client selection |
| TASK-0091 | TASK-0087 | Editor form model |
| TASK-0092 | TASK-0091 | Line editing |
| TASK-0093 | TASK-0087 | Editor form model |
| TASK-0094 | TASK-0088 | Profile defaults |
| TASK-0095 | TASK-0032, TASK-0087 | Dialog primitives, Editor form model |
| TASK-0096 | TASK-0091, TASK-0093, TASK-0094, TASK-0095 | Line editing, Discount controls, Tax controls, Currency change |
| TASK-0097 | TASK-0022, TASK-0032, TASK-0087 | Router and public routes, Dialog primitives, Editor form model |
| TASK-0098 | TASK-0096, TASK-0097 | Derived totals, Dirty navigation guard |
| TASK-0099 | TASK-0086, TASK-0089, TASK-0098 | Quote details, Client selection, Save snapshot and concurrency |
| TASK-0100 | TASK-0086, TASK-0098 | Quote details, Save snapshot and concurrency |
| TASK-0101 | TASK-0086 | Quote details |
| TASK-0102 | TASK-0032, TASK-0086 | Dialog primitives, Quote details |
| TASK-0103 | TASK-0086 | Quote details |
| TASK-0104 | TASK-0061, TASK-0083 | Client details, Quote list query |
| TASK-0105 | TASK-0062, TASK-0074 | Client deletion, Quote schema |
| TASK-0106 | TASK-0085, TASK-0090, TASK-0092, TASK-0099, TASK-0100, TASK-0101, TASK-0102, TASK-0103, TASK-0104, TASK-0105 | Currency-safe total sorting, Inline client creation, Line reorder, Create quote, Update quote, Duplicate quote, Delete quote, Status changes, Related quotes, Referenced client deletion |
| TASK-0107 | TASK-0020 | Foundation exit review |
| TASK-0108 | TASK-0047, TASK-0055, TASK-0082 | Profile repository, Client adapter, Finance persistence checkpoint |
| TASK-0109 | TASK-0048 | Profile validation |
| TASK-0110 | TASK-0086, TASK-0107, TASK-0108, TASK-0111 | Quote details, PDF renderer spike, Document model, Document localization |
| TASK-0111 | TASK-0029 | Language switching |
| TASK-0112 | TASK-0107, TASK-0108, TASK-0111 | PDF renderer spike, Document model, Document localization |
| TASK-0113 | TASK-0108 | Document model |
| TASK-0114 | TASK-0020 | Foundation exit review |
| TASK-0115 | TASK-0099, TASK-0100, TASK-0109, TASK-0112, TASK-0113, TASK-0114 | Create quote, Update quote, Business eligibility, PDF pagination, Demo disclaimer, Filename generation |
| TASK-0116 | TASK-0110, TASK-0115 | Preview rendering, Save and export |
| TASK-0117 | TASK-0020 | Foundation exit review |
| TASK-0118 | TASK-0117 | FX coverage spike |
| TASK-0119 | TASK-0118 | FX adapter |
| TASK-0120 | TASK-0086, TASK-0096, TASK-0119 | Quote details, Derived totals, FX cache |
| TASK-0121 | TASK-0071, TASK-0077, TASK-0081 | Tax and total calculation, Quote RLS and grants, Quote repository contracts |
| TASK-0122 | TASK-0024, TASK-0121 | Query isolation, Dashboard aggregate contracts |
| TASK-0123 | TASK-0022 | Router and public routes |
| TASK-0124 | TASK-0035, TASK-0099, TASK-0120, TASK-0122, TASK-0123 | Visual reference review, Create quote, FX failure handling, Dashboard queries, Period filter |
| TASK-0125 | TASK-0031, TASK-0035, TASK-0122, TASK-0123 | Form primitives, Visual reference review, Dashboard queries, Period filter |
| TASK-0126 | TASK-0035, TASK-0120, TASK-0122, TASK-0123 | Visual reference review, FX failure handling, Dashboard queries, Period filter |
| TASK-0127 | TASK-0035, TASK-0086, TASK-0122, TASK-0123 | Visual reference review, Quote details, Dashboard queries, Period filter |
| TASK-0128 | TASK-0116, TASK-0124, TASK-0125, TASK-0126, TASK-0127 | PDF integration checkpoint, KPI cards, Status chart, Monthly chart, Recent quotes |
| TASK-0129 | TASK-0021, TASK-0066 | Mode composition, Demo locking spike |
| TASK-0130 | TASK-0071, TASK-0129 | Tax and total calculation, Demo storage schema |
| TASK-0131 | TASK-0054, TASK-0129 | Client repository contracts, Demo storage schema |
| TASK-0132 | TASK-0121, TASK-0129 | Dashboard aggregate contracts, Demo storage schema |
| TASK-0133 | TASK-0048, TASK-0050, TASK-0129 | Profile validation, Preferences persistence, Demo storage schema |
| TASK-0134 | TASK-0032, TASK-0050, TASK-0130 | Dialog primitives, Preferences persistence, Demo seed |
| TASK-0135 | TASK-0043, TASK-0131, TASK-0132, TASK-0133, TASK-0134 | Sign out and cache cleanup, Demo client adapter, Demo quote adapter, Demo profile adapter, Demo reset |
| TASK-0136 | TASK-0022, TASK-0031 | Router and public routes, Form primitives |
| TASK-0137 | TASK-0106, TASK-0128, TASK-0136 | Quote integration checkpoint, Dashboard and FX checkpoint, Landing content |
| TASK-0138 | TASK-0135, TASK-0137 | Mode isolation regression, Landing screenshot optimization |
| TASK-0139 | TASK-0103, TASK-0105, TASK-0122, TASK-0131, TASK-0132, TASK-0133 | Status changes, Referenced client deletion, Dashboard queries, Demo client adapter, Demo quote adapter, Demo profile adapter |
| TASK-0140 | TASK-0047, TASK-0103, TASK-0105, TASK-0122 | Profile repository, Status changes, Referenced client deletion, Dashboard queries |
| TASK-0141 | TASK-0082, TASK-0132 | Finance persistence checkpoint, Demo quote adapter |
| TASK-0142 | TASK-0051, TASK-0063, TASK-0138 | Auth integration checkpoint, Client integration review, Demo integration checkpoint |
| TASK-0143 | TASK-0051, TASK-0063, TASK-0138 | Auth integration checkpoint, Client integration review, Demo integration checkpoint |
| TASK-0144 | TASK-0051, TASK-0063, TASK-0138 | Auth integration checkpoint, Client integration review, Demo integration checkpoint |
| TASK-0145 | TASK-0116, TASK-0135 | PDF integration checkpoint, Mode isolation regression |
| TASK-0146 | TASK-0020 | Foundation exit review |
| TASK-0147 | TASK-0051, TASK-0063, TASK-0138, TASK-0146 | Auth integration checkpoint, Client integration review, Demo integration checkpoint, Performance methodology spike |
| TASK-0148 | TASK-0051, TASK-0063, TASK-0138 | Auth integration checkpoint, Client integration review, Demo integration checkpoint |
| TASK-0149 | TASK-0142 | Browser matrix |
| TASK-0150 | TASK-0139, TASK-0140, TASK-0141, TASK-0143, TASK-0144, TASK-0145, TASK-0147, TASK-0148, TASK-0149 | Full contract suite, Cross-account isolation, Finance regression, Responsive audit, Accessibility audit, PDF artifact review, Performance budgets, Dependency security review, Test integrity audit |
| TASK-0151 | TASK-0008 | Baseline acceptance |
| TASK-0152 | TASK-0022, TASK-0151 | Router and public routes, Hosting eligibility confirmation |
| TASK-0153 | TASK-0135, TASK-0136, TASK-0151 | Mode isolation regression, Landing content, Hosting eligibility confirmation |
| TASK-0154 | TASK-0018 | Local migration harness |
| TASK-0155 | TASK-0019 | Protected CI quality gate |
| TASK-0156 | TASK-0150, TASK-0152, TASK-0153, TASK-0154, TASK-0155 | System exit review, SPA routing spike, Preview isolation spike, Backup restore spike, Release metadata spike |
| TASK-0157 | TASK-0156 | Release candidate verification |
| TASK-0158 | TASK-0157 | Authorized deployment |
| TASK-0159 | TASK-0158 | Production smoke |
| TASK-0160 | TASK-0159 | Stable release acceptance |
