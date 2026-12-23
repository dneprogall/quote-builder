---
id: SPEC-BAK
title: Backup and Recovery
type: specification
status: Draft
scope: QuoteBuilder P0
---
# Backup and Recovery

Working canonical specification based on approved consolidation and available Stage 10–13 decisions. EB-001 pending; no execution authorization.

## Policy
Manual local encrypted backups as needed; verified backup mandatory before risky migration. No remote third-party backup P0, no fixed RPO/RTO guarantee. Owner controls retention and secure storage. Never commit backups, credentials or private records. Provider-managed backup availability is not assumed. VAL-009/SPK-14 validates actual scope and restore procedure locally.

## Procedure
Confirm source target and authorization, identify schema/data/auth coverage and limitations, export using validated tooling, encrypt, record timestamp/revision/checksum and storage location without secrets. Verify readability and restore into isolated local target with authorized synthetic or appropriately protected data. Verify counts, constraints, RLS and application behavior. Production restore requires separate explicit recovery authorization, impact assessment and acceptance of possible lost writes. Never use production as test target.
