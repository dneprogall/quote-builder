---
id: EVID-M00-W3-PROVENANCE-20261218
title: Current sources for historical decision and risk topics
type: evidence
status: Draft
scope: M00 / W3 / W3-OI-01, W3-OI-04 and W3-OI-05
---
# Current sources for historical decision and risk topics

The owner accepted [CR-0013](../governance/CR-0013.md) on 2026-12-18. [DOC-037 through DOC-043](../governance/requirements-traceability.md) record the review rules. ADR-0022 provides context and remains proposed. The archived [crosswalk](M00-W3-source-corrections/SOURCE-CROSSWALK.md) supplies search labels only.

## Provisional amendment labels

The following checks trace current wording. Earlier identifiers, amendment dates and the order of historical changes remain unverified. No row relies on a reconstructed label as authority.

| Provisional label | Current source | Matrix references | Review and remaining check |
|---|---|---|---|
| AM-01 | [Infrastructure](../deployment/infrastructure.md) L13 | INF-025 | Confirm the Pages Free direction. Provider eligibility remains VAL-002. No migration date inferred. |
| AM-02 | [Infrastructure](../deployment/infrastructure.md) L13 | INF-017, INF-023 | Check the zero-cost ceiling separately from the single hosted project limit. No actual quota evidence claimed. |
| AM-03 | [Authentication](../product/features/authentication.md) L12 | AUT-011, AUT-016 | Check signup disclosure and deferred email verification. Contact format checks do not establish ownership. |
| AM-04 | [Register](../governance/consolidation-register.md) L149 | AUT-012, AUT-016 | Check that forgotten passwords have no P0 recovery flow. |
| AM-05 | [Authentication](../product/features/authentication.md) L12 | AUT-012, AUT-016 | Check absence of recovery and distinguish signed-in password change under VAL-006. AM-04 and AM-05 share the recovery rule. |
| AM-06 | [Security](../architecture/security.md) L16 | AUT-018, INF-019 | Check SMTP deferral even for free service. No future provider commitment. |
| AM-07 | [Backup policy](../deployment/backup-and-recovery.md) L13 | BAK-007, BAK-008 | Require verified encrypted local backup before risky migration. Actual restore remains VAL-009. |
| AM-08 | [Backup policy](../deployment/backup-and-recovery.md) L13 | BAK-009 | Inspect backup destinations for third-party remote copies. |
| AM-09 | [Backup policy](../deployment/backup-and-recovery.md) L13 | BAK-011, BAK-020 | Review owner retention and storage custody separately. No duration inferred. |
| AM-10 | [Backup policy](../deployment/backup-and-recovery.md) L13 | BAK-001 | Inspect claims for fixed P0 recovery objectives. No future target inferred. |
| AM-11 | [Owner license decision](../governance/CR-0001.md) L10–11 | DOC-035, DOC-036 | Verify MIT and exact holder dneprogall at TASK-0011. The current decision supplies no earlier approval date. |
| AM-12 | [Release process](../deployment/release-process.md) L20 | REL-020, INF-025 | Confirm Direct Upload separately from provider eligibility and release authorization. |

## Threat and risk locators

The [threat model](../architecture/threat-model.md) L17–34 supplies 18 named threats. The [decision review](M00-W3-decision-review.md) L97–114 gives requirement IDs and a proposed check for each. The following name differences are explicit. All other names match directly. Source order carries no identifier meaning.

| Source name | Earlier review wording | Verification detail |
|---|---|---|
| Supply-chain compromise | Supply chain | CI-015 and CI-017 cover action pins and frozen dependency resolution. |
| FX failure or malformed data | FX failure | FX-010, FX-013 and FX-016 cover validated fallback. Malformed responses must be tested separately from loss of connectivity. |
| Data loss / free-tier outage | Data loss or outage | BAK-007, BAK-015 and INF-003 distinguish restoration from service availability. |

For credential leakage at L28, SEC-038 adds scanning to the prior exposure response checks. For lost update at L22, DB-057 through DB-072 extend the checks to deletion and status actions. Tampered financial totals at L24 retain the documented frontend trust limitation under ARC-027. No risk has been accepted through this mapping.

The [risk register](../deployment/risk-register.md) L33 names 16 engineering topics. The [conflict review](M00-W3-conflict-review.md) L33–48 uses those names and supplies the control links and proposed checks. Context loss concerns task inputs. Session context loss concerns revalidation at handoff. Debt maps to visibility of blocked work only. Prioritization remains unspecified. The register L17–31 also retains 15 working IR labels, with checks in the [decision review](M00-W3-decision-review.md) L120–134. IR12 also uses BAK-020. The [risk proposal](../governance/CR-0014.md) is pending.

## REC-08 and remaining work

The [register](../governance/consolidation-register.md) L35, L52 and L134 and [documentation policy](../governance/documentation-policy.md) L28 support DOC-033 and DOC-034. The task index alone supplies status. Completion reports preserve evidence. Original selections cannot change task status. This resolves the W3 reference question for REC-08. TASK-0005 and TASK-0006 remain proposed downstream checks for allocation and handoff. No task state changed.

W3-OI-05 now has both independent current decisions. W3-OI-01 still requires review of partial original-source links. W3-OI-02 and W3-OI-03 retain the atomicity, ADR and verification review. W3-OI-04 retains assessment and control coverage. No earlier evidence report was rewritten.

## Verification

Documentation review on 2026-12-18, macOS arm64, branch `master`, HEAD `918365067824cda2099e3a79430ed7edfa512cd3`, with local W3 changes. Input matrix SHA-256 was `53399db35aadaf21a22f68b08ca0dd2dc30ce084ffeba2e4e9786868b7e3e125`. Runtime checks and dry runs remain pending. RED does not apply to this documentation change. EB-001 remains unaccepted.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks confirmed 991 unique matrix IDs and source locations, the unchanged 982-entry prefix, relative links across 54 local documents and no changes to reference sources, archived source corrections or package manifest. The checks compared 12 provisional amendment mappings, 18 threat names including three explicit aliases, 16 engineering topics and 15 working IR labels with their sources and prior review rows. Review links establish documented coverage only. No control effectiveness or likelihood has been inferred.
