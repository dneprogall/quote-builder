---
id: EVID-M00-W3-PREFERENCES-20261218
title: Preference transitions and persistence verification review
type: evidence
status: Draft
scope: M00 / W3 / CR-0018, profile, finance and persistence
---
# Preference transitions and persistence verification review

The owner accepted [CR-0018](../governance/CR-0018.md) on 2026-12-18. [PRF-022 through PRF-042](../governance/requirements-traceability.md) resolve the source precedence in ARC-037. Existing account defaults, DEM-003 and independent PDF settings remain applicable. The scenarios below describe expected observations for later testing.

| Transition | Expected observation |
|---|---|
| Public Russian and dark to a new private profile | The account starts in English and light. Its initialization leaves the public choice unchanged. |
| Private English and dark to demo | Demo uses the public Russian and dark choices. Demo reset preserves both. |
| Account A save pending while switching to account B | No A settings appear while B is loading. A late response cannot affect the visible B profile. |
| Private preference write rejected | Preserve newer edits, show a localized failure and keep the saved profile and public settings unchanged. |
| Logout or expiry | Restore the public choices for this browser profile and origin. Verify public storage contains no account identifier. |
| Private or demo export under dark UI | Output stays light. Compare the requested document language independently of the UI language. |

## Atomicity and overlap

| Current anchor | Trace disposition |
|---|---|
| PRF-017 through PRF-020 | Per-account persistence and initial values remain the baseline. PRF-028 through PRF-039 specify transitions, conflicts and isolation. |
| I18N-006 and PRF-020 | The language default applies in both contexts. PRF-025 handles public fallback and PRF-029 handles new account initialization. |
| DEM-003 and ARC-073 | PRF-027 tests retention on reset. PRF-040 tests entry from a private session. Independent FX and private record preservation remain required. |
| I18N-004 and PDF-006 | PRF-041 and PRF-042 add transition scenarios without establishing separate document defaults. |
| DB-012 | DB-074 through DB-079 separate the preference for caller scope from security review, search path, qualified references, grants and ownership when elevation is necessary. No elevated implementation is selected. |
| DB-005 and DB-016 | Keep both suite-level obligations. Shared adapter evidence and actual local database transaction evidence are distinct. DB-026 through DB-049 identify separate database observations. |
| FIN-001, FIN-004, FIN-007 and FIN-012 | Retain parent IDs and their existing child links. Record separate checks for exact representation, validation, operation order and independent expected values. No candidate fixture is promoted. |

Revisited DB-001 through DB-051, FIN-001 through FIN-054, PRF-006 through PRF-009 and I18N-004 through I18N-007. The 113 verification methods now identify specific inputs, failure conditions or evidence. Real DB verification still requires isolated local Supabase. SPK-08 and independent owner approval remain prerequisites for freezing protected financial examples.

## Open allocation question

The [register](../governance/consolidation-register.md) L79 and [domain model](../domain/domain-models.md) L22 preserve uniqueness without a gapless guarantee. The [text decision](../governance/CR-0009.md) L21 leaves case sensitivity unresolved. [CR-0019](../governance/CR-0019.md) proposes handling two manual case variants and collisions between manual and automatic numbers. No case-folding or counter behavior from the proposal is an active test expectation.

## Evidence

Planning on 2026-12-18, macOS arm64, branch `master`, input revision `918365067824cda2099e3a79430ed7edfa512cd3` with local W3 edits. Input matrix SHA-256 was `7e7fce709b5066c7e2c4a8b8255840c40485760c320b97e40d22acd2b13ce13f`. No runtime RED, database, browser, PDF, CI or provider execution. No protected expectation or task status changed. EB-001 remains pending.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks confirmed 1,119 unique IDs and valid locations, links across 73 local documents, 27 new locators and five preference specifications. Reversing the 113 method changes in memory and omitting the appended section reproduced the input matrix hash. Arithmetic checks reproduced F02 savings and F08 maximum total. Application behavior remains unverified.
