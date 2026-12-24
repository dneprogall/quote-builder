# R18 — Architecture and data source review

Reviewed checklist source rows against existing requirement wording and architecture/data specification families. Partial links explicitly retain missing independent traceability. No implementation verification.

| Source row | Previous links | Revised links | Finding |
|---|---|---|---|
| SRC-02-ROW-119 | ARC-010, DS-006, PDF-004 | ARC-010 | Direct |
| SRC-02-ROW-120 | ARC-001, ARC-087, PDF-004, ARC-006, ARC-085 | ARC-001, ARC-004, ARC-082, ARC-083, ARC-084, ARC-085, ARC-086, ARC-087 | Direct |
| SRC-02-ROW-121 | ARC-007, ARC-027 | ARC-084 | Partial: container/presentational explicit props and events not independently indexed |
| SRC-02-ROW-122 | CI-034, CI-019, DS-010, ARC-003, DS-005 | ARC-011, DS-009, DS-011, DS-012 | Direct |
| SRC-02-ROW-123 | ARC-065, ARC-097, ARC-036, ARC-100, ARC-098 | ARC-094, ARC-097 | Direct |
| SRC-02-ROW-124 | ARC-097, DSH-003, QTE-050, PDF-004, QTE-016 | ARC-093, ARC-094, ARC-095, ARC-097, ARC-035 | Direct |
| SRC-02-ROW-125 | AGT-016, ARC-084 | ARC-084, ARC-003 | Partial: reusable hook responsibility not independently indexed |
| SRC-02-ROW-126 | ARC-007, ARC-008, ARC-108, ARC-106, ARC-014 | ARC-007, ARC-008, ARC-086 | Direct: explicit composition, no DI container |
| SRC-02-ROW-127 | PRD-008, ARC-014, ARC-086, ARC-098, ARC-053 | ARC-050, ARC-085, DB-006, DB-007 | Direct |
| SRC-02-ROW-128 | ARC-081, ARC-080, ARC-023, ARC-019, ARC-021 | ARC-018, ARC-019, ARC-081 | Direct |
| SRC-02-ROW-131 | ARC-014, ARC-104, ARC-102, ARC-103, ARC-015 | ARC-014, ARC-104 | Direct |
| SRC-02-ROW-132 | ARC-082, ARC-084, ARC-087, ARC-006, ARC-011 | ARC-003, ARC-006, ARC-087 | Direct |
| SRC-02-ROW-150 | ARC-051, PRD-008, INF-024, ARC-048 | ARC-017, ARC-051, ARC-103 | Direct |
| SRC-02-ROW-152 | DOC-020, DB-042, DB-033, DB-028, DB-034 | ARC-092, ARC-103 | Direct |
| SRC-02-ROW-154 | DOC-006, SEC-027, CI-001, ARC-005, ARC-073 | DB-018, DB-047, DB-048, DB-049, DB-015 | Direct |
| SRC-02-ROW-157 | ARC-035, SEC-014, SEC-003, UX-006, ARC-048 | ARC-095, CLT-023, QTE-049 | Direct |
| SRC-02-ROW-158 | ARC-045, ARC-074, ARC-055, ARC-098, ARC-046 | ARC-018, ARC-019, ARC-046 | Partial: individual failure categories require specific mapping |
| SRC-02-ROW-159 | DB-037, ARC-052, AGT-017, CI-020, CI-021 | ARC-040 | Partial: cancellation/obsolete response clause not independently indexed |
| SRC-02-ROW-160 | DB-002, SEC-010, PRF-010, AGT-020, CI-027 | ARC-041, ARC-063, DB-002 | Partial: bounded transient read retry clause not independently indexed |
| SRC-02-ROW-162 | ARC-058, SEC-014, DSH-003, CI-018, FX-009 | ARC-093, ARC-035, ARC-038, ARC-065 | Direct |
| SRC-02-ROW-164 | PRD-008, ARC-050, ARC-066, ARC-048, DB-029 | ARC-067, DB-019, DB-030, DB-031 | Direct |
| SRC-02-ROW-165 | DEM-001, DB-051, ARC-100, DEM-003, ARC-088 | ARC-100, ARC-047 | Direct: demo only |
| SRC-02-ROW-166 | ARC-048, DB-004, DB-002, DEM-003, DB-007 | ARC-048, ARC-091, ARC-100 | Direct |

## Exit decision
W3 remains blocked. This is not a complete semantic audit. Remaining candidate links, deferred dispositions, historical AM authority, atomicity, ADR applicability and verification specificity require review. No owner approval inferred.


## R19
15 additional source rows reviewed; 168 of the original 217 preliminary rows remain unreviewed (assuming R17/R18 counts). Partial findings remain blocking. See R19-DOMAIN-SOURCE-REVIEW.md.
