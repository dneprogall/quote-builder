---
id: EVID-M00-W3-CALENDAR-20261219
title: Calendar date and recovery traceability review
type: evidence
status: Draft
scope: M00 / W3 / CR-0022 and operational controls
---
# Calendar date and recovery traceability review

The owner approved [CR-0022](../governance/CR-0022.md) on 2026-12-19. Updated quote feature, business rules, domain models, duplicate use case, database function contract and PDF exporter. The [matrix](../governance/requirements-traceability.md) attributes QTE-024 and QTE-043 directly to the owner decision. ADR-0003 covers draft lifecycle, ADR-0005 persistence, ADR-0007 adapter parity and ADR-0011 document handling. They do not independently establish the default day.

| Existing anchors | Separate observations for later verification |
|---|---|
| QTE-024, QTE-053 | QTE-120–125 distinguish initialization, override, midnight, zone change, later saves and required validation. Opening at 23:59 and saving at 00:01 preserves the initial calendar day. |
| QTE-043, QTE-044 | QTE-126–127 distinguish the start of a duplicate from its commit. Initiating a separate copy after midnight selects the next day. Expiry clearing and uncertain outcome reconciliation remain unchanged. |
| DB-011, QTE-025, PDF-027 | QTE-128–131 cover both calendar fields across devices and both document surfaces. Same-day expiry is valid. Earlier expiry still fails. |
| DSH-015, DSH-041 | QTE-132–134 separate creation and update timestamps from issue and expiry and retain UTC creation filtering. |

## Operational overlap review

The following splits retain the original parent records. A shared observation may support multiple anchors for the same revision. Authorization, successful execution and owner acceptance require distinct evidence.

| Parent | Atomic coverage |
|---|---|
| BAK-001–002 | BAK-009–010 and BAK-021–024 cover destinations, both recovery guarantees and three commit exclusions. BAK-025 covers provider availability. |
| BAK-003 | BAK-012–013 retain target and checksum. BAK-026–035 cover authority, inventory limits, tooling, encryption and the remaining manifest fields. |
| BAK-004–005 | BAK-014–017 retain readability, isolation, constraints and RLS. BAK-036–038 add data scope, counts and application checks. BAK-006 and BAK-019 remain one production test prohibition. |
| BAK-018 | BAK-039–040 distinguish impact analysis and loss acceptance from restore authorization. |
| REL-005, INF-013 | REL-045–051 separate incident records, scope approval, known-good artifact and compatibility before switching. REL-008 remains the preservation duty. |
| REL-006, INF-015 | REL-052–054 separate the preferred forward correction from both automatic reversal prohibitions. |
| REL-007, REL-009 | REL-055–060 cover the six recovery observations including INF-014 smoke. REL-061–062 distinguish successful checks from owner acceptance. |

## Local documentation evidence

2026-12-19, Darwin arm64, Python 3.14.3, master at `918365067824cda2099e3a79430ed7edfa512cd3` with earlier W3 changes. Used `git status -sb`, `git rev-parse HEAD`, `git diff --check` and inline `python3` inspection. Checked relative Markdown destinations and trailing whitespace for files from `git ls-files -m -o --exclude-standard docs`. Structural checks passed for 1,249 distinct seven-column rows, 53 added IDs, source line bounds and named ADR destinations. After restoring the prior two ADR labels in memory, the SHA-256 of newline-joined Python list representations of the first 1,196 rows excluding verification column six remained `394d5d6e2b66dd6f5110022e486e8455d57565aa906a21c701abfe2fb85f615f`.

Runtime date behavior, generated documents, database, backup and recovery checks are Not Run. [CR-0023](../governance/CR-0023.md) remains proposed for list ordering across pages. W3-OI-02 and W3-OI-03 remain open. No commit, baseline acceptance or task status change.
