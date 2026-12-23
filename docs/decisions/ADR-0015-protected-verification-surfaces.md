---
id: ADR-0015
title: Protected verification surfaces
type: decision
status: Accepted
scope: QuoteBuilder P0
---
# ADR-0015 — Protected verification surfaces

## Status and provenance
The project owner accepted this record on 2026-12-21 at revision `a2393decdc1123cdf6240e2e4e5d36b06abb666c`. The original working decision date remains unknown. EB-001 requires separate acceptance.

## Context and drivers
Protects evidence integrity; scoped stop may delay implementation.

## Decision
Prohibit unilateral weakening of approved tests and gates; suspected defects require owner-approved separate correction task and commit.

## Alternatives
Change expected values to match output; bypass failing gates. These are comparison alternatives reconstructed for review, not a claim of historical deliberation.

## Rationale, consequences and limitations
Protects evidence integrity; scoped stop may delay implementation. No technical validation is claimed.

## Verification requirements
Protected diff review, AGP01–15 and owner review. Result: Not Run.

## Reconsideration triggers
Contradiction in approved test or requirement. Follow change control; do not silently substitute.

## Related specifications
- [testing/test-integrity-policy.md](../testing/test-integrity-policy.md)
