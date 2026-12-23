---
id: SPEC-INF-RISK
title: Risk Register
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Risk Register

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Unified working register
IR01–15 are working labels retained from available decision context under [CR-0013](../governance/CR-0013.md); owner acceptance and evidence pending. No risk is automatically accepted.

| ID | Risk | Control / response |
|---|---|---|
| IR01 | Free project pause | Monitor terms; recovery runbook |
| IR02 | Capacity | Measure usage |
| IR03 | Quota | Stop before cost |
| IR04 | Terms change | Revalidate eligibility |
| IR05 | FX coverage | All 90 pairs spike |
| IR06 | FX downtime | Validated cache fallback |
| IR07 | Forgotten password | P1 recovery warning |
| IR08 | Unverified email | Explicit limitation |
| IR09 | Dependencies | Pinned versions and review |
| IR10 | Deploy failure | Authorized rollback |
| IR11 | DB loss | Verified local backup |
| IR12 | Local backup loss | Owner retention and secure storage |
| IR13 | Agent test manipulation | Protected tests and owner review |
| IR14 | Credentials | Least privilege and incident response |
| IR15 | Free-tier changes | Quarterly review |

Engineering risks ER01–16: context loss, drift, scope, abstraction, conflicts, false completion, test manipulation (linked IR13), finance regression, demo divergence, dependencies, documentation, debt, fragmentation, debugging loops, session context loss, premature release. Controls: AGENTS/context manifests, traceability, task scope, DAG, evidence, protected tests, shared contracts, pinned dependencies, handoff and owner gates. Cite each topic by name and source location. The ER range does not authenticate individual historical IDs. The assessment below records responsibility, likelihood, impact and status. Mandatory violations block regardless of severity.

## Assessment on 2026-12-18

Under [CR-0014](../governance/CR-0014.md) the project owner decides risk treatment. The authorized agent reviews evidence, proposes controls and escalates within task scope. Each row describes one exposure and its consequence. Impact applies to that scenario. Misleading FX totals are a high-impact finance defect even though the loss of an estimate alone is medium impact.

Likelihood is unknown for every entry at this revision. The package contains plans without sufficient dated exposure, recurrence or control effectiveness evidence to estimate frequency. Each evidence cell identifies missing inputs. At the stated review point assess exposure and control results separately. Keep unknown where the data still cannot support a rating. Reassess on relevant changes. These review points do not postpone earlier mandatory gates.

The planned controls have not been verified by this review. No residual risk is accepted. Actual blockers remain in [open items](../governance/open-items.md). Related entries use working IR labels, current engineering topics or [threat names](../architecture/threat-model.md). Control IDs resolve in the [matrix](../governance/requirements-traceability.md).

### Infrastructure and operations

| Topic | Trigger and consequence | Impact | Control and evidence needed | First review or trigger | Related exposure | Accountable | Likelihood | Status |
|---|---|---|---|---|---|---|---|---|
| IR01 | Provider pauses an idle project, interrupting private quoting | High | INF-003, INF-027. Inspect pause rules, recovery steps and activity profile | VAL-001 before adoption | Data loss / free-tier outage, IR15 | Owner | Unknown | Control planned |
| IR02 | Capacity exhaustion prevents saving quotes | High | INF-001. Compare measured usage, growth and remaining capacity with limits | VAL-001 before adoption, then usage review | IR03, Data loss / free-tier outage | Owner | Unknown | Control planned |
| IR03 | Quota exhaustion forces a service stop to prevent charges | High | INF-017. Check usage thresholds and evidence of a zero-cost stop path | Before relying on each free service | IR02, IR04 | Owner | Unknown | Control planned |
| IR04 | Changed terms make required hosting ineligible | High | INF-025, INF-027. Compare dated terms and document affected gates | Provider selection and each terms change | IR15 | Owner | Unknown | Control planned |
| IR05 | An unsupported currency pair prevents a complete estimate while original amounts remain usable | Medium | FX-005. Obtain dated results for all 90 directions and missing-pair handling | VAL-004 before adoption | FX failure or malformed data, IR06 | Owner | Unknown | Control planned |
| IR06 | Provider downtime temporarily removes estimates while quoting remains usable | Medium | FX-010, FX-013. Review availability history and fallback with expired or absent cache | VAL-004 before adoption | FX failure or malformed data, finance regression | Owner | Unknown | Control planned |
| IR07 | A forgotten password prevents further access to private records | High | AUT-012, AUT-016. Review signup warning and available evidence of lockouts. Do not imply recovery | Before M03 signup | IR08 | Owner | Unknown | Control planned |
| IR08 | An unverified address is mistaken for proof of identity, risking disclosure | High | AUT-011. Inspect warning and all uses of account email for unsupported trust | Before M03 authentication | Spoofed identity, IR07 | Owner | Unknown | Control planned |
| IR09 | A compromised dependency exposes private data | High | CI-015, CI-016, CI-017. Inspect pinned versions, review history and compatibility evidence | VAL-005 before each adoption | Supply-chain compromise, dependencies | Owner | Unknown | Control planned |
| IR10 | A failed deployment leaves core actions unavailable | High | INF-013, REL-013. Review candidate history and authorized compatible rollback evidence | Before first release or recovery decision | premature release, IR11 | Owner | Unknown | Control planned |
| IR11 | Database loss destroys private records | High | BAK-008, BAK-015. Review loss exposure and isolated restore results separately | VAL-009 before risky migration or release | Data loss / free-tier outage, IR12 | Owner | Unknown | Control planned |
| IR12 | Loss of the only usable backup prevents recovery | High | BAK-011, BAK-014, BAK-020. Obtain sanitized custody, retention and readability evidence | Before relying on the first backup | Data loss / free-tier outage, IR11 | Owner | Unknown | Control planned |
| IR13 | Manipulated tests conceal a financial or security defect | High | TST-023, AGT-014. Inspect protected diffs, CI failure detection and owner review records | First protected change or M01 CI design, whichever comes first | Malicious PR, test manipulation | Owner | Unknown | Control planned |
| IR14 | Credentials enter a log or artifact and permit unauthorized access | High | CI-028, SEC-020, SEC-021, SEC-038. Check privileges, redaction and scanning coverage with synthetic probes | Before handling credentials or enabling CI | Credential leakage, Malicious PR | Owner | Unknown | Control planned |
| IR15 | A missed change in free limits threatens uninterrupted operation under the cost ceiling | High | INF-027. Compare dated eligibility evidence with the latest terms and review history | Initial eligibility, then quarterly or on change | IR04, IR01 | Owner | Unknown | Control planned |

### Engineering

| Topic | Trigger and consequence | Impact | Control and evidence needed | First review or trigger | Related exposure | Accountable | Likelihood | Status |
|---|---|---|---|---|---|---|---|---|
| context loss | An omitted task prerequisite leads to rework before verification | Medium | DOC-010. Compare required inputs to revision-specific preflight records | Each task preflight | session context loss | Owner | Unknown | Control planned |
| drift | A stale data contract permits a financial mismatch | High | DOC-002, DOC-012. Compare changed rules with every affected consumer and verification record | Each contract change | finance regression, documentation | Owner | Unknown | Control planned |
| scope | Unapproved work changes production data | High | CI-014, AGT-043. Compare authority with proposed actions and staged changes | Before task selection and each scope change | premature release | Owner | Unknown | Control planned |
| abstraction | An unused layer makes a feature harder to modify | Medium | ARC-002. Review actual consumers and cost of removing the layer | First relevant design review | fragmentation | Owner | Unknown | Control planned |
| conflicts | Competing rules yield an incorrect saved amount | High | DOC-009. Compare authorities and obtain resolution before affected work | Each preflight or conflicting change | drift, finance regression | Owner | Unknown | Control planned |
| false completion | Missing checks permit a defective release | High | AGT-036 through AGT-041. Audit missing, skipped and unsuccessful mandatory outcomes | First completion review | premature release, IR13 | Owner | Unknown | Control planned |
| test manipulation | A changed expectation hides incorrect totals | High | TST-023, AGT-014. Inspect independent expectations and protected diff history | Before first protected test change | IR13, finance regression | Owner | Unknown | Control planned |
| finance regression | An altered rounding boundary produces incorrect totals | High | FIN-025, TST-016. Review independent cases and dated calculation results | Before finance implementation and at M05 | Tampered financial totals, IR06 | Owner | Unknown | Control planned |
| demo divergence | An adapter bypasses conflict checks and loses newer edits | High | TST-031, DB-057 through DB-072. Compare both adapters and concurrent tabs | Before dependent demo writes under SPK-11 | Lost update, IR09 | Owner | Unknown | Control planned |
| dependencies | Incompatible pinned packages block a build until a compatible set is selected | Medium | CI-016, CI-017. Compare clean build results and peer compatibility for proposed versions | VAL-005 before adoption | IR09, Supply-chain compromise | Owner | Unknown | Control planned |
| documentation | A broken noncritical reference sends a reviewer to the wrong section | Low | DOC-010, DOC-012. Inspect link failures and correction history. Escalate missing mandatory context | Each documentation change | drift | Owner | Unknown | Control planned |
| debt | A deferred noncritical repair causes repeated manual work | Medium | AGT-040. Review outstanding items and repeat work. Mandatory gaps remain blocking | First deferral proposal | false completion | Owner | Unknown | Control planned |
| fragmentation | Duplicated rules diverge across screens and require manual reconciliation | Medium | ARC-004, DOC-012. Review import boundaries and competing definitions | First cross-feature reuse | abstraction, drift | Owner | Unknown | Control planned |
| debugging loops | Repeated corrections consume time without addressing the cause | Medium | AGT-013. Review failed attempts, evidence and root-cause analysis | First failed correction, mandatory review after three unsuccessful corrections | IR13 | Owner | Unknown | Control planned |
| session context loss | A resumed session uses obsolete authority and performs an unauthorized action | High | DOC-033, DOC-034. Compare handoff, current authorization and tree at resumption | Every session transfer | context loss, scope | Owner | Unknown | Control planned |
| premature release | An unapproved revision reaches production | High | REL-013 through REL-015. Compare approval, target, artifact and candidate hash | Before release authorization or deployment | IR10, false completion | Owner | Unknown | Control planned |
