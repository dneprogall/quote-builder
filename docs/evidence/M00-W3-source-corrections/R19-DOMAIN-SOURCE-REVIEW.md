# R19 domain source review

Reviewed original MVP lines 46–65 against W2 quotes, PDF, demo, financial calculations and the candidate inventory. Direct means the listed clauses have direct candidate links; partial findings remain open. No implementation verification or historical decision confirmation.

| Source row | Previous links | Revised links | Finding |
|---|---|---|---|
| SRC-01-ROW-023 | QTE-047, QTE-045, QTE-046, QTE-048, ARC-095 | QTE-045, QTE-046, QTE-047, QTE-048, QTE-049, QTE-050 | Direct |
| SRC-01-ROW-024 | QTE-001, QTE-012, QTE-002, CLT-025, QTE-011 | QTE-006, QTE-007, QTE-008, QTE-009, QTE-010, QTE-011, QTE-012 | Partial: no email delivery scope exclusion not independently indexed |
| SRC-01-ROW-025 | QTE-025, QTE-037, QTE-047, QTE-032, QTE-024 | QTE-018, QTE-019, QTE-020, QTE-021, QTE-022, QTE-023, QTE-024, QTE-025, QTE-026, QTE-027, QTE-028, QTE-029, QTE-030, QTE-031, QTE-032, QTE-037, QTE-038, QTE-012 | Direct |
| SRC-01-ROW-026 | UX-008, A11Y-018, QTE-035, QTE-033, QTE-034 | QTE-029, QTE-030, QTE-033, QTE-034, QTE-035, QTE-036 | Direct |
| SRC-01-ROW-027 | QTE-040, QTE-003, QTE-015, DB-003, ARC-036 | QTE-013, QTE-014, QTE-015, QTE-016, QTE-017, QTE-039, QTE-040, PRD-001 | Direct |
| SRC-01-ROW-028 | PDF-001, PDF-002, PDF-007, PDF-011, PDF-008 | PDF-001, PDF-005, PDF-006, PDF-007, PDF-008, PDF-009, PDF-010, PDF-011, PDF-012, PDF-013, PDF-014, PDF-015, PDF-016, PDF-017 | Partial: document field inventory and upload exclusion not independently indexed |
| SRC-01-ROW-029 | PRD-001, QTE-004, ARC-019, ARC-068, ARC-080 | PRD-001, ARC-019, ARC-020 | Direct |
| SRC-01-ROW-030 | DEM-001, NAV-004, DEM-007, DEM-003, NAV-001 | DEM-001, DEM-002, DEM-003, DEM-004, DEM-005, DEM-006, DEM-007, NAV-001, NAV-004 | Direct |
| SRC-01-ROW-032 | FIN-014, FIN-002, FIN-001, TST-019, FIN-006 | FIN-014, FIN-002 | Direct |
| SRC-01-ROW-033 | FIN-027, FX-001, FIN-001, FIN-003, FIN-042 | FIN-015, FIN-016, FIN-003, FIN-027, FIN-028, FIN-029 | Direct |
| SRC-01-ROW-034 | FIN-053, FIN-046, FIN-043, FIN-007, FIN-022 | FIN-042, FIN-043, FIN-044, FIN-045, FIN-046, FIN-047, FIN-048, FIN-049, FIN-050, FIN-051, FIN-052, FIN-021, FIN-023, FIN-024, FIN-011 | Partial: historical rounding operand remains open |
| SRC-01-ROW-035 | FIN-032, FIN-039, QTE-025, FIN-035, FIN-033 | FIN-030, FIN-031, FIN-032, FIN-033, FIN-034, FIN-035, FIN-036, FIN-037, FIN-038, FIN-039, FIN-008, QTE-023, QTE-024, QTE-025, QTE-026, QTE-028 | Partial: required currency/date distinct from defaults |
| SRC-01-ROW-036 | DSH-004, DSH-017, DSH-018, UX-002, DSH-006 | FX-006, FX-007, FX-008, FX-013, DSH-017, DSH-018 | Partial: currency-change warning/round/revalidate not independently indexed |
| SRC-01-ROW-037 | QTE-021, PDF-020, QTE-018, DB-042, DB-046 | QTE-018, QTE-019, QTE-020, QTE-021, DB-038, DB-039, ARC-069 | Partial: non-gapless semantics not independently indexed |
| SRC-01-ROW-038 | QTE-012, QTE-001, DSH-011, INF-015, AGT-026 | QTE-012 | Partial: no pretend sending exclusion not independently indexed |

W3-OI-01 remains open. No normative matrix changes.
