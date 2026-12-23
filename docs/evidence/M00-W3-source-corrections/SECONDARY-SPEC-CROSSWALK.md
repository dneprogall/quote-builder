# Secondary specification crosswalk

Reviewed against W2 threat model, risk register, NFR and product limitations. Mapped controls are not implementation evidence. Partial rows remain open.

| Source | Subject | Candidate IDs | Disposition |
|---|---|---|---|
| Threat model | Cross-owner reads/writes and client reference | DB-018 DB-029 DB-043 DB-047 DB-048 SEC-031 SEC-032 SEC-034 | Partial: exact historical TH numbering pending |
| Threat model | Direct writes, lost update, partial save | DB-014 DB-026 DB-035 DB-037 DB-041 | Mapped controls |
| Threat model | XSS and open redirect | SEC-006 SEC-008 SEC-009 SEC-010 AUT-014 | Mapped controls |
| Threat model | Session/cache and credential leakage | SEC-012 SEC-013 SEC-014 SEC-016 SEC-020 SEC-021 | Partial: complete threat coverage pending |
| Threat model | Malicious PR and supply chain | CI-015 CI-017 CI-029 CI-030 CI-031 CI-032 CI-033 CI-034 | Mapped controls |
| Threat model | Preview and FX failure | ARC-026 ARC-032 FX-010 FX-013 FX-018 | Mapped controls |
| Threat model | Data loss and outage | BAK-007 BAK-008 BAK-015 INF-003 | Mapped controls |
| Threat model | Spoofed identity and tampered totals | DB-027 DB-028 DB-019 DB-030 DB-031 | Partial: residual trust and PDF exhaustion review pending |
| Risk register | IR01–04, IR15 free tier | INF-001 INF-017 INF-023 INF-025 | Partial: monitoring cadence and risk ratings pending |
| Risk register | IR05–08 FX and auth | FX-005 FX-010 AUT-002 AUT-016 | Mapped controls |
| Risk register | IR09–14 dependencies, deploy, backup, test manipulation, credentials | CI-015 CI-017 INF-013 BAK-008 BAK-011 AGT-020 SEC-020 SEC-021 | Partial: complete risk control mapping pending |
| NFR | Responsive DS and accessibility | UX-006 UX-007 UX-008 A11Y-009 DS-012 | Partial: DS-only rule review pending |
| NFR | Security and local tests | SEC-009 SEC-014 SEC-031 SEC-032 DB-047 | Mapped controls |
| NFR | Meaningful tests and independent goldens | TST-027 TST-015 | Partial: branch thresholds pending |
| NFR | Performance targets | ARC-116 ARC-117 ARC-118 ARC-119 ARC-120 ARC-121 ARC-122 ARC-123 ARC-055 PRD-009 | Mapped targets; implementation controls partial |
| NFR | Infrastructure | INF-017 INF-023 INF-024 INF-025 | Mapped controls |
| Product limitations | Email, recovery, demo loss, FX, live document | AUT-002 AUT-016 DEM-007 FX-002 FX-003 PDF-001 | Mapped limitations |
| Product limitations | Free availability, recovery, telemetry | INF-003 BAK-001 INF-021 | Mapped limitations |
| Product limitations | Payments, invoices, tax, offline, shared onboarding, frontend trust | PRD-008 DB-019 | Partial: remaining explicit exclusions need mapping |
