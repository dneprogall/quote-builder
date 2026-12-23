# R14 corrective audit

## Identifier correction

R13 contained 760 inventory rows and 757 unique identifiers. The earlier uniqueness claim was incorrect. First assignments remain unchanged; later assignments are corrected below. Historical reports remain evidence, not current authority. References to the collided IDs outside the inventory require semantic disambiguation before acceptance.

| Later assignment (old) | Corrected ID | Obligation |
|---|---|---|
| I18N-001 | I18N-005 | Switch language without reload. |
| I18N-002 | I18N-006 | Default language to EN. |
| I18N-003 | I18N-007 | Do not automatically detect language. |

## Reviewed overlaps

- BAK-006 / BAK-019: identical obligation, source and line. Retain BAK-006 as canonical candidate; BAK-019 is an alias, not an additional coverage obligation. Preserve both verification methods where applicable.
- INF-005/007/010/011/012/016: retain separate runbook applicability; identical evidence wording does not establish duplicate scope.
- A11Y-001, DS-001/005/015, UX-001/005/014/018: shared normative-language convention; classify as document interpretation metadata, not eight independent product tests.
- PRF-020 / I18N-006: default EN overlap; shared verification of profile default and runtime locale initialization, distinct contexts retained pending full semantic review.

## REC-08 and AM-11

REC-08 is explicitly supported by consolidation-register.md section 3 and Stage 12 decision-family mapping. Preserve task-index as sole status authority and completion evidence as separate historical evidence. W5/W6 must supply canonical implementation documents and verification. MIT is supported by approved conversation context but not located by literal search of the eight W2 archives; historical AM-11 evidence remains pending. Do not claim closure.

## Exit

760 unique inventory IDs after correction; no new obligations. All five W3 blockers remain open. No technical checks executed.
