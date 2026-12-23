# R12 focused specification reconciliation

All ten documents flagged by R11 were reopened from W2 archives. R11 coverage counts omitted some inventory sections: accessibility and internationalization already had direct rows. This report supersedes that zero-row classification, not the normative specifications.

| Document | Disposition |
|---|---|
| docs/README.md | Reference index; no new normative IDs. |
| docs/reference/glossary.md | Reference definitions; no new normative IDs. |
| docs/design/accessibility.md | Existing A11Y-001–028; A11Y-001 is metadata, not an independent obligation; atomic review still pending. |
| docs/product/features/internationalization.md | Existing I18N-001–003; four candidate additions; overlap with PRF-009/020 retained for review. |
| docs/architecture/dependency-compatibility.md | Normative adoption rules; candidate additions; exact versions and compatibility evidence pending. |
| docs/integrations/exchange-rate-provider.md | Normative provider boundary; candidate additions; existing FX-001–013 cover cache/projection; exact cache and rounding semantics pending. |
| docs/architecture/threat-model.md | Mixed threat inventory and mitigation obligations; historical TH mapping and mitigation-level crosswalk pending. |
| docs/deployment/risk-register.md | Risk/control register; IR/ER ownership and control crosswalk pending; no invented ratings or acceptance. |
| docs/product/non-functional-requirements.md | Cross-cutting normative summary; detailed DS, A11Y, SEC, TST, performance and INF crosswalk pending. |
| docs/product/product-limitations.md | Mixed scope constraints and residual risks; explicit crosswalk pending, not classified as purely informative. |

New rows are candidates, not proof of independent atomicity. Existing IDs are preserved. No technical validation executed. Full source crosswalk and ADR applicability remain open. W3 exit blocked.
