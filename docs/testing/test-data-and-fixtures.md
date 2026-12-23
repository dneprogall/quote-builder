---
id: SPEC-TST-FIXTURES
title: Test Data and Fixtures
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Test Data and Fixtures

Working canonical specification; EB-001 pending. Based on the approved consolidation register, original source requirements and available Stage 09–13 decision context. Atomic requirement IDs and independent historical audit remain pending. No implementation authorization.

## Isolation and data lifecycle
Use synthetic deterministic data only. Separate local test DB from development and hosted production; verify target before reset/seed. Never use real customer data, secrets or production backups in tests. Use separate A/B/anonymous contexts and known IDs for adversarial access. Seed through controlled setup, assert using ordinary user permissions. Keep tests independent; clean up only owned test resources. Control clocks, timezone, locale, random seeds and network responses where relevant. Use UTC for dashboard createdAt boundaries. Demo seed and reset must follow the product contract, not a substitute for test fixtures.

## Financial goldens
Expected outcomes MUST be derived independently from the approved financial specification, never from the implementation under test. Record input, currency precision, intermediate gross/discount/net/subtotal/tax and final total, calculation method and review status. USD 3 × 0.01 at 50% line discount gives gross 0.03, discount 0.02, net 0.01. Include JPY and KWD ties, multi-line rounding, full/zero discounts, fixed discount above subtotal rejection, maximum magnitude, invalid scale/range, currency change and exact transport. F01–F08 in [financial calculations](../domain/financial-calculations.md) are candidate examples; the rounded-gross operand is owner-confirmed; storage/transport checks must be resolved before protected golden approval. Do not silently freeze unresolved values. Use independent decimal arithmetic or hand derivation; record evidence. Property tests supplement, not replace, concrete goldens.

## Boundary fixtures
Cover 1 and 50 lines, invalid 0/51, stable IDs, duplicate positions, cross-owner references, concurrent versions, manual number collision, rollback, missing and corrupt demo storage, stale FX cache and incomplete rates, Cyrillic and long multipage PDF, incomplete business profile, dirty export and failed save. Exercise applicable empty/loading/error states. Mock network errors explicitly; do not mask mandatory real integration. FX provider evidence must distinguish fixture responses from actual all-90-pair validation. PDF inspection uses synthetic names and addresses.

## Governance
Fixtures and expected results supporting approved AC are protected. Changes require integrity review; do not remove difficult cases or change expected values to match actual output. Sanitize logs, screenshots, traces and reports. No secret or private payload in evidence. Exact fixture directory naming and reusable factories are implementation details subject to existing architecture; avoid a generic fixture framework without demonstrated need.
