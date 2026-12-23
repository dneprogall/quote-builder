# Targeted source corrections

Original MVP lines 11–16, W2 Testing Strategy and Infrastructure, and current matrix inspected. No normative changes.

| Source row | Previous | Revised | Finding |
|---|---|---|---|
| SRC-01-ROW-004 | TST-027, DS-002, AGT-006, DS-004, ARC-019 | TST-027, TST-026, TST-004, AGT-006, DS-002 | Partial: trivial exports exemption and applicable feature paths in Testing Strategy L13; independent IDs pending |
| SRC-01-ROW-005 | TST-033, AGT-031, AGT-015, AGT-025, AGT-023 | TST-032, TST-033, AGT-004, AGT-015 | Reviewed: TDD and mandatory gate protection |
| SRC-01-ROW-006 | ARC-051, INF-023, ARC-017, SEC-016, INF-024 | INF-020, INF-023, INF-024, ARC-051, DB-013, DB-018, DB-024 | Partial: migration/setup and full RLS coverage need explicit mapping |
| SRC-01-ROW-007 | PRD-003, AUT-017, REL-010, AUT-016, INF-021 | PRD-003, REL-010 | Partial: OUT scope-change rule needs independent link |
| SRC-01-ROW-008 | ARC-103, AGT-009, SEC-033, CI-029, DB-015 | SEC-001, SEC-004, DB-018, DB-015, TST-010, TST-028 | Partial: explicit RLS policy coverage needs additional mapping |
| SRC-01-ROW-009 | DEM-001, DEM-003, PRD-002, PRD-004, DEM-004 | PRD-002, PRD-004, DEM-001 | Partial: seed and permanent demo label need explicit mapping |

W3 remains blocked. Five rows are partial; one reviewed. No technical verification.
