---
id: SPEC-DS-COMPONENTS
title: Component Catalog
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Component Catalog

Working canonical specification; EB-001 pending. Based on the approved consolidation register, B01–B04 working specifications and available Stage 08 decision context. MUST denotes an approved obligation; candidate details are not binding. No implementation authorization.

## Required catalog (as needed before use)
| Components | Behavioral contract |
|---|---|
| Button, IconButton, Link | Correct native semantics, accessible names, focus, disabled/loading behavior; link navigates, button acts |
| Text, Heading, Card, Badge | Semantic hierarchy; badge status readable without color |
| TextField, Textarea, NumberField, DateField | Label, value, help/error association; preserve editable input; exact decimal validation at boundary |
| Select, Checkbox, FormField | Accessible selection, keyboard operation, validation and required indication |
| Dialog, ConfirmDialog | Focus entry/trap/return, accessible title, safe cancel, explicit destructive confirmation |
| Toast | Localized success/error feedback; nonblocking announcement; not sole error channel |
| Tabs | Selected state, keyboard navigation and associated panels |
| Table/DataList | Semantic desktop data and equivalent mobile cards, sort and row actions |
| Pagination, SearchField, FilterControls | URL-owned list state, accessible controls and reset behavior |
| Skeleton, EmptyState, ErrorState, Spinner | Distinct loading/empty/error states; meaningful retry and no misleading data |
| AppShell, PageHeader | Navigation, active state, heading and actions |
| KpiCard, ChartContainer | Labeled values, approximate FX indication, independent states, accessible chart alternative |
| LineItemRow | Stable identity, accessible reorder and move controls, inline validation |
| MoneyDisplay | Locale-aware exact currency precision; no floating-point financial calculations |
## Component acceptance
Every used primitive MUST have relevant size/variant and focus/disabled/error/loading states, documented props, at least one meaningful behavioral test and Storybook coverage of important states. Test keyboard and screen-reader semantics where relevant. Feature compositions use these APIs; exact prop names and variants are implementation details pending task design. Do not create empty components to satisfy inventory.
See [interaction patterns](interaction-patterns.md) and [design system](design-system.md).
