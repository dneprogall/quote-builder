---
id: SPEC-INT-FX
title: Exchange Rate Provider
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Exchange Rate Provider

EB-001 pending. Working wording based on approved consolidation register, B01–B03 and available Stage 05–13 decision context. No implementation authorization. See the [W3 review](../evidence/M00-W3-exit-review.md) for requirement mappings and provenance limits.

## Provider boundary
Frankfurter v2 is a candidate, not verified. VAL-004/SPK-09 must verify all 90 directed nonidentity pairs among USD EUR GBP CAD AUD CHF TRY AED JPY KWD, response semantics, browser access and $0 eligibility. Identity conversion needs no external pair. Do not assume reciprocal or triangulated coverage without approved evidence. Provider interface exposes validated rates and freshness metadata, not raw response objects.

## Cache and projection
Public localStorage cache, 24h freshness, last-success fallback. Validate positive finite exact rates, supported currencies and provider dates; distinguish stale from unavailable. Under [CR-0016](../governance/CR-0016.md), record the effective date and successful validated UTC retrieval instant separately per directed pair. When next needed at age 24 hours or more, refresh. Reads, failures and invalid responses never renew freshness. A validated same-date response may renew it. Never silently regress the effective date. Reject malformed cache entries and invalid or future retrieval instants. A failed refresh may fall back to a valid prior rate regardless of age with its date and a visible localized stale warning. Without a usable rate report unavailable, never zero. Exact key and rate encoding remain pending. No private quote/customer data sent to provider. Approximate profile-currency conversion only dashboard/editor/details; never persist converted quote amounts or include FX in PDF. Currency change is not conversion. Missing required rate makes affected aggregate unavailable, not a misleading partial total. Preserve full decimal precision for validated rates and group products. The application rounds only the final amount of each dashboard metric under [CR-0005](../governance/CR-0005.md).

## Verification
Coverage matrix all 90 pairs, identity, malformed/zero/missing rates, expiry, stale fallback, provider outage, partial coverage, cache corruption and no quote mutation. Provider terms and availability are not verified here. See [FX feature](../product/features/exchange-rates.md).
