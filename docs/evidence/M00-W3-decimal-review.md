---
id: EVID-M00-W3-DECIMAL-20261218
title: Decimal contract and remaining queue review
type: evidence
status: Draft
scope: M00 / W3 / decimal entry, deployment, governance and reference
---
# Decimal contract and remaining queue review on 2026-12-18

The owner approved [CR-0011](../governance/CR-0011.md). [FIN-055 through FIN-071](../governance/requirements-traceability.md) distinguish raw input, canonical values and presentation. The decision leaves calculation boundaries and FX feeds unchanged.

## Boundary review

| Scenario | Expected observation |
|---|---|
| Enter USD price `12.500` | Three fractional digits exceed the limit before removing zeros. Reject and preserve the draft. |
| Enter KWD price `12,500` | Three digits are valid. Canonical value `12.5` displays with three fractional digits. |
| Enter `1.235` in USD or switch a valid KWD price to USD | Reject direct USD entry. Only the confirmed switch under CR-0004 rounds the valid KWD price to `1.24` without FX. |
| Tax and quantity share input `000.00` | The raw scale fits both. Only tax permits zero. |
| Database returns a padded representation of an accepted value | Verify the exact magnitude before normalizing storage padding. Do not reinterpret a submitted excessive scale as storage padding. SPK-08 remains required. |

## Additional queue review

Physical lines refer to the archived [review queue](M00-W3-source-corrections/REVIEW-QUEUE.md). The open-items excerpts preserve earlier batch states. Current governance and subsequent decisions determine what is still open.

| Lines | Disposition |
|---|---|
| 188, 197, 210, 227, 376, 384, 394, 422 | Table headings provide context only. |
| 190–194 | Under ADR-0017 distinguish synthetic local, ephemeral CI, isolated preview and authorized production. Inspect a preview bundle for backend configuration, missing private configuration for safe failure and unknown-target handling before any data operation. |
| 199–203, 208 | Compare free-tier, runtime, dependency and isolated CI evidence with VAL-001–003, VAL-005 and SPK-06. INF-017 and INF-023 preclude paid fallback and a second hosted project. No version selection or eligibility result follows from this table. |
| 204–207 | VAL-007–010 require actual routing, preview, restore and candidate evidence at their respective gates. Verify deep links separately from missing asset responses. |
| 212–215 | Severity examples classify exposure, core failure, isolated failures and cosmetic issues. Preserve immediate stop and notification for security, data and finance incidents regardless of label. |
| 217–218, 223 | Verify the same artifact from selection through acceptance and tag under ADR-0019. Failed checks block release. A deployed state alone supplies no acceptance. FIR/VG/CG provenance remains open. |
| 226, 229–232, 243 | IR01–04 and IR15 link pause, capacity, quota and eligibility to INF-001, INF-017 and INF-027. Review actual limits and headroom. No risk ratings or acceptance inferred. |
| 233–236 | IR05–08 require directed FX coverage, validated fallback and explicit recovery and verification limitations. Keep VAL-004 and VAL-006 separate. |
| 237–242 | IR09–14 cover dependency review, authorized rollback, restore evidence, owner backup custody, verification integrity and credential response. Retain existing W3-OI-04 mappings and unresolved historical identities. |
| 375, 386–392 | The documentation index and authority order distinguish planning decisions from EB acceptance. Verify source authority, links, sanitized evidence and task-index status separately. |
| 378–379, 382–383 | Editorial and factual changes cannot silently alter requirements. Capture impact and explicit disposition for proposed normative changes. |
| 393, 396–401 | VAL-001–006 retain their earliest gates. Eligibility, FX coverage, dependencies and secure password change each need separate evidence. |
| 402–408 | VAL-007–012 include visual and performance prerequisites. Preserve SPK-06, SPK-08, SPK-10 and SPK-11 even where a validation row does not enumerate them. |
| 409–410 | Retain unresolved technical names and ADR applicability for contract review. Proposed spellings do not establish approved dependencies. |
| 411–415, 417–418, 420 | Historical batch summaries and old validation states remain historical. CR-0002–0011 address specific later decisions. Version and mutation behavior still needs review under [CR-0012](../governance/CR-0012.md). No historical experiment or owner approval inferred. |
| 421 | Distinguish an investigation outcome from verification evidence and candidate adoption. Updating a register cannot close a gate alone. |
| 424–429, 437–444 | Glossary entries define scope, tasks, evidence, autonomy and readiness. They create no approval, test pass, RPO or RTO guarantee. |
| 430–436 | RLS, RPC, OCC, quote aggregate, decimal transport, golden, modes and parity are definitions. Verify their behavior against data, finance and integration specifications independently. |

## Coverage and handoff

The [dashboard](M00-W3-dashboard-review.md), [period](M00-W3-period-review.md), [navigation](M00-W3-navigation-review.md), [text](M00-W3-text-review.md), [contact](M00-W3-contact-review.md) and current reviews account for 160, 104, 99, 45, 46 and 104 distinct entries respectively. Count overlapping groups within the first pass once. These are dispositions of archived lines, not 558 approved requirements. W3 still requires atomicity and overlap review, historical evidence, secondary mappings and requirement-specific ADR and verification review.

Planning on macOS arm64, branch `master`, input revision `918365067824cda2099e3a79430ed7edfa512cd3` with earlier W3 edits. Input matrix SHA-256 was `389890169e6bef100346c0e1d5093904da376dc1a505ce2fde2e73eafa60866b`. No application RED, protected fixture change, database, browser, spike, CI or release activity. EB-001 remains pending.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks verified 966 unique matrix IDs and their source locations, the unchanged 949-entry prefix, 17 new locators and relative links across 47 local documents. The six sets cover physical lines 5–562 exactly once across passes. Independent decimal checks confirmed the raw fractional digit counts and HALF_UP result for the KWD to USD example. Prior F01–F06 arithmetic and routing checks passed. These checks cover documentation only.
