---
id: EVID-M00-W3-DECISIONS-20261218
title: Decision provenance and source reconciliation
type: evidence
status: Draft
scope: M00 / W3 / EB-001 proposed
---
# Decision and source review on 2026-12-18

Planning review under [handoff step 3](../implementation/local-handoff.md), AGENTS sections 2–3 and the owner's request to continue to a decision point. TASK-0003 is the task-index reference. Its proposed predecessor is TASK-0002. Neither task status changed. No Git repository, branch or HEAD was available. No research, adoption, implementation, testing of application behavior or acceptance was authorized here.

Input revision: SHA-256 `ec42a5923f81f0cf10f8e30524370ef2b6692c2edd4c6d228895f7b38f6f23f6` of PACKAGE-MANIFEST.json. All 198 input files matched before edits. Local evidence from [December 17](M00-W3-local-review.md) is separate. The original archive manifest remains unchanged. Local review changes are confined to this report, the [draft matrix](../governance/requirements-traceability.md) and [open items](../governance/open-items.md).

## Authority and decision boundary

The [register](../governance/consolidation-register.md) section 3 records approval of REC-01 through REC-08. The [historical decision crosswalk](M00-W3-source-corrections/SOURCE-CROSSWALK.md) explicitly reconstructs AM numbering. The AM labels below identify topics for review. No historical amendment number or effective date was independently verified. All ADR associations are proposed. The checks below describe future verification.

| Decision | Source and current trace | Verification or remaining gap |
|---|---|---|
| REC-01 | SRC-01-ROW-012, QTE-052 and product scope L17 amend the archive step in the original flow. | Inspect schema, actions and filters for archive support. Keep deletion distinct. |
| REC-02 | SRC-01-ROW-091, SRC-02-ROW-292 and SRC-02-ROW-293, PRD-008, PRD-010, INF-023. | Verify scope and onboarding permission separately. A project cap conveys no onboarding permission. |
| REC-03 | SRC-01-ROW-029, PRD-001, PRD-011, PRD-012, ARC-020, ARC-080, ARC-081 and A11Y-017. | Exercise delayed success and localized rejection for applicable client, quote and profile writes. Check live regions. Retain the parent for validation, confirmation and view states. |
| REC-04 | SRC-01-ROW-028, PDF-001, PDF-004, PDF-026, PDF-027, PRD-014 and PDF exporter L13–16. | Inspect actual PDF and HTML against the same saved model. Check print and upload exclusions separately. |
| REC-05 | SRC-01-ROW-030, DEM-001 through DEM-007 and ARC-047. | Check visible storage-loss explanation, corrupt storage, explicit reset, preserved preferences and production isolation. |
| REC-06 | SRC-01-ROW-004 and SRC-01-ROW-079, TST-027, TST-035 through TST-046, TST-004 through TST-006. | Inspect behavior inventory independently of line reports and per-module branch gates. Classification globs remain open. |
| REC-07 | SRC-02-ROW-181, PRD-009, landing L12 and performance L27. | Inspect optimized production images and deferred noncritical loading. PDF timing candidates do not prove image optimization. |
| REC-08 | SRC-01-ROW-010 and SRC-01-ROW-092, DOC-033 and DOC-034, AGENTS sections 8–9. | TASK-0005 is the proposed index review and TASK-0006 the agent review. Check a conflicting historical report against the index and inspect revision-bound evidence. W5/W6 execution pending. |

| Reconstructed label | Current evidence | Limit or check |
|---|---|---|
| AM-01 | INF-025, ADR-0016 | Check Cloudflare Pages eligibility under VAL-002. A historical provider switch date remains unverified. |
| AM-02 | INF-017, INF-023, PRD-006, ADR-0016 | Inspect cost exposure and hosted inventory separately. |
| AM-03 | AUT-011, AUT-016, ADR-0009 | Check the signup warning and lack of a P0 ownership claim. |
| AM-04 | AUT-012, AUT-016, ADR-0009 | Inspect sign-in for unsupported forgotten-password entry points. |
| AM-05 | AUT-012, AUT-016, AUT-003 | Inspect absence of a P0 recovery path separately from authenticated password change under VAL-006. |
| AM-06 | Register L149, security L16, ADR-0009, AUT-018, INF-019 | SMTP is deferred even if free. A specific future SMTP delivery commitment cannot be inferred. |
| AM-07 | BAK-007, BAK-008, ADR-0020 | Require verified encrypted local backup before risky migration and VAL-009 evidence. |
| AM-08 | BAK-009, backup policy L13 | Inspect storage destinations for remote third-party copies. |
| AM-09 | BAK-011, backup policy L13 | Inspect owner retention and secure storage evidence without prescribing a duration. |
| AM-10 | BAK-001, product limitations L12 | No fixed P0 RPO/RTO. No future target or P1 promise established. |
| AM-11 | [TASK-0011](../implementation/tasks/M01/TASK-0011.md) L13 requests MIT and a verified copyright holder. [R14](M00-W3-source-corrections/R14-CORRECTIVE-AUDIT.md) reports discussion only. | Blocked. Obtain the original approval or a current owner decision, including the exact holder. Retain missing provenance if the decision is new. |
| AM-12 | INF-025, REL-020, infrastructure L13, ADR-0019 | Check validated Direct Upload separately from provider choice and revision-specific release authorization. |

## All six deferred rows

Source references use the [original row inventory](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md). The review preserves all six dispositions. PRD-003 protects P0 timing but does not identify deferred features.

| Row | Trace and scope | Proposed check |
|---|---|---|
| SRC-01-ROW-039 | Product scope L15 lists the six groups. Original L68 specifies PDF templates, client fields, branding, catalog, dashboard and keyboard shortcuts. | Compare P0 feature inventory with these extensions. Preserve required keyboard accessibility. |
| SRC-01-ROW-049 | Error handling L32, ARC-022, INF-021. Deferral applies to external monitoring and analytics. | Retain lint, formatting, CI and configuration work. Before later telemetry adoption recheck consent and exclusion of customer, quote and monetary payloads. |
| SRC-02-ROW-098 | Register L149, AUT-012, AUT-016, AUT-018. | Check signup warning and absence of email recovery. BAK-009 concerns backups. |
| SRC-02-ROW-186 | QG-002, QG-001, INF-021. | Keep local performance measurements and VAL-012. Inspect P0 for external measurement transmissions. |
| SRC-02-ROW-234 | ARC-022, INF-021, error handling L32. | Check sanitized local diagnostics without remote reporting. |
| SRC-02-ROW-235 | INF-021, product limitations L12, error handling L32. | Check P0 for analytics calls. Backup restore and email-change candidates are unrelated. |

## Overlap review

Normalized extracted wording by lowercasing and trimming terminal spaces and periods. All four repeated groups in the 762-row input were inspected against their source contexts.

- BAK-006 and BAK-019 cite the same sentence at backup policy L16. Use one production-target denial case linked to both IDs.
- INF-005, INF-007, INF-010, INF-011, INF-012 and INF-016 apply the same evidence fields to six different runbooks. Check each runbook independently.
- A11Y-001, DS-001, DS-005, DS-015, UX-001, UX-005, UX-014 and UX-018 describe how to read design documents. Treat these as document interpretation during review. They do not supply eight UI test cases.
- I18N-006 and PRF-020 cover default English at different boundaries. Check fresh UI and a new account separately, then check saved RU survives restoration. I18N-002 is formatting. Retain all IDs.

## Queue and historical references

The [W2 queue](M00-W3-source-corrections/REVIEW-QUEUE.md) contains 558 locators. All match the original text after trimming surrounding whitespace and resolving the nine replaced files via the superseded snapshots. All nine snapshots match the [W2 hashes](M00-W3-source-corrections/SOURCE-SNAPSHOT-MANIFEST.md). In the assembled input 514 lines remain identical at the same location and 44 differ. This is a locator check only.

- Database functions L18 and screen specifications L17 now resolve the sixth KPI as Total Paid Amount, DSH-019.
- User journeys L12, L14–25 now use UJ-001 through UJ-010 in the same order. Preserve the new numbering and all failure paths.
- In open items, L13–26 and L29 moved forward six lines unchanged. The other 14 old lines at L10, L43–44, L55, L60, L62–63, L70, L77, L84, L88, L99, L106 and L114 belong to prior review text. Use the current register for status. DOC-014 through DOC-020 now link to their exact W2 sentences. All seven remain historical.

## Failure and recovery review for the ten journeys

These proposed checks extend the [core paths](../product/user-journeys.md) using [error handling](../architecture/error-handling.md) L17–32. Task-specific acceptance cases remain open.

| Journey | Requirement links | Failure and recovery check |
|---|---|---|
| UJ-001 | DEM-003, DEM-004, ARC-047 | Corrupt local data or exhaust quota. Show recovery without silent reset or production fallback. Confirm reset preserves preferences and FX. |
| UJ-002 | AUT-002, AUT-004, ARC-039, PRF-002 | Delay session restoration and fail profile loading. Prevent premature private reads and retry the eligible read without repeating signup. |
| UJ-003 | AUT-004, AUT-005, SEC-012, SEC-013 | Reject invalid credentials safely. Expire a restored session and check cleanup before sign-in as another account. |
| UJ-004 | CLT-003, CLT-004, CLT-018 | Create a reference before confirmed deletion and verify denial. On stale update preserve input for explicit recovery. |
| UJ-005 | QTE-018, QTE-028, QTE-017, DB-041 | Reject invalid item count and number collision. Verify no partial aggregate and retain the draft for correction. |
| UJ-006 | QTE-014, QTE-015, QTE-016, QTE-040 | Edit during delayed save and cause a version conflict. Keep newer changes dirty and guard navigation. |
| UJ-007 | QTE-041, QTE-042, QTE-043, QTE-044, DB-015 | Open an unavailable record without leaking ownership. Avoid automatic duplicate retries after uncertain outcome. Inspect successful duplicate defaults separately. |
| UJ-008 | PDF-016, PDF-017, PDF-018, PDF-019 | Check missing business details, failed save and failed rendering separately. Retry rendering from the saved revision without another unnecessary write. |
| UJ-009 | DSH-005, DSH-018, DSH-019, FX-010 | Remove a required rate and fail an independent query. Keep other sections visible and distinguish stale fallback from unavailable totals. |
| UJ-010 | PRF-007, PRF-017, PRF-018, SEC-013 | Conflict on preference update, then switch accounts. Verify no false success or leakage and restore each saved preference. |

## Secondary specifications

Use [threat model](../architecture/threat-model.md) wording as locators. The current order cannot authenticate historical TH numbers. All database scenarios require isolated real local execution under TST-028 and TST-029.

| Threat | Matrix evidence | Proposed verification |
|---|---|---|
| Spoofed identity | DB-027, DB-028, SEC-033 | Reject absent identity and derive identity from authentication even when the payload differs. |
| Cross-owner reads | SEC-031, SEC-034, DB-047 | Compare own, known foreign and anonymous reads. |
| Cross-owner writes | SEC-032, DB-022, DB-048 | Deny foreign writes and owner reassignment. Re-read both accounts. |
| Cross-owner client reference | DB-043, SEC-036 | Reject a foreign client reference and verify no saved aggregate. |
| Direct aggregate mutation | DB-014, SEC-035 | Inspect grants and attempt direct writes with ordinary permissions. |
| Lost update | DB-035, DB-036, DB-037 | Race saves at the same version and inspect the single committed increment. |
| Partial save | DB-041, SEC-037 | Fail late and compare header, children and allocation with the prior state. |
| Tampered financial totals | DB-019, DB-030, DB-031, ARC-027 | Reject malformed values. Document structurally valid arithmetic tampering as residual frontend trust. |
| XSS | SEC-006, SEC-008, SEC-009, SEC-023 | Inspect inert rendering of untrusted synthetic text and check CSP. |
| Open redirect | AUT-014, AUT-015 | Reject external destinations and retain a safe internal path. |
| Session/cache leakage | SEC-012, SEC-013, SEC-014 | Inspect runtime cleanup across logout and account switch and check persisted storage. |
| Credential leakage | SEC-004, SEC-020, SEC-021 | Inspect artifacts with synthetic markers and review incident escalation. |
| Malicious PR | CI-029, CI-030, CI-032 | Inspect untrusted workflow privileges and secret boundaries. |
| Supply chain | CI-015, CI-017 | Check action pins and frozen resolution on lockfile mismatch. |
| Preview exposure | ARC-090, ARC-102 | Inspect bundle and network for production config and auth paths under VAL-008. |
| FX failure | FX-010, FX-013, FX-016 | Reject malformed rates and verify fallback without partial totals. |
| PDF resource exhaustion | QTE-028, DB-032, ARC-122, ARC-123 | Compare standard and 50-item artifacts under VAL-012 and check refusal of 51 items. |
| Data loss or outage | BAK-007, BAK-015, INF-003 | Exercise synthetic local restore under VAL-009. Report service availability separately. |

The [risk register](../deployment/risk-register.md) supplies working IR labels only. No likelihood, impact, owner assignment or risk acceptance is inferred.

| Risk | Control links | Evidence to request at the applicable gate |
|---|---|---|
| IR01 | INF-003, INF-027 | VAL-001 pause terms and recovery procedure |
| IR02 | INF-001 | Measured usage and remaining capacity |
| IR03 | INF-001, INF-017 | Headroom and response before any charge |
| IR04 | INF-027, INF-025 | Reassessment after terms change |
| IR05 | FX-005 | VAL-004 results for all 90 directed pairs |
| IR06 | FX-010, FX-013 | Offline fallback with and without cached rates |
| IR07 | AUT-012, AUT-016 | Recovery warning before account creation |
| IR08 | AUT-011 | No email ownership assurance |
| IR09 | CI-015, CI-016, CI-017 | VAL-005 compatibility and dependency review |
| IR10 | INF-013, INF-016 | Authorized rollback with schema compatibility |
| IR11 | BAK-008, BAK-015 | Verified backup and local recovery evidence |
| IR12 | BAK-011, BAK-014 | Retention, secure storage and readability |
| IR13 | TST-023, AGT-001, AGT-002 | Protected diff inspection and owner review |
| IR14 | CI-028, SEC-020, SEC-021 | Least privilege and authorized incident containment |
| IR15 | INF-027 | Dated quarterly provider terms review |

Additional partial mappings from the [secondary inventory](M00-W3-source-corrections/SECONDARY-SPEC-CROSSWALK.md) now have direct targets. Check shared UI boundaries via ARC-011 and DS-009, responsive preservation via UX-006, and coverage via TST-037 through TST-046. Product limitations map to PRD-015 through PRD-018, PRD-010 and ARC-027. An engineering risk list alone does not establish historical ER identities or ratings.

## Evidence and limitations

Local shell on macOS arm64 with Python 3.14.3. Reused the [input audit](M00-W3-local-review.md) before edits. Ran `git status -sb`, `git rev-parse HEAD` and a case-insensitive whole-word search for MIT and AM-11 in the two originals, superseded files and register. No primary approval located. Compared paths, text and hashes with Python standard-library checks. Recheck the local draft from the package root with the following read-only command.

```sh
python3 - <<'PY'
import json,hashlib
from pathlib import Path
import re,collections
g=Path('docs/governance')
t=g/'requirements-traceability.md'
rr=[l.split(' | ') for l in t.read_text().splitlines() if re.match(r'^\| [A-Z0-9]+-\d{3} \| \[',l)]
d={r[0][2:]:r for r in rr}

m=json.loads(Path('PACKAGE-MANIFEST.json').read_text())
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
print('changed',[f for f in m if sha(f)!=m[f]['sha256']])
e=Path('docs/evidence/M00-W3-source-corrections')
snap=dict((f,h) for h,f in re.findall(r'`([a-f0-9]{64})` `(docs/.*?)`',(e/'SOURCE-SNAPSHOT-MANIFEST.md').read_text()))
old={str(p).split('/docs/')[-1]:p for p in Path('docs/evidence/superseded').rglob('*.md')}
print('W2',len(old),[f for f,p in old.items() if sha(p)!=snap.get('docs/'+f)])
def loc(f,i,s):
 lines=Path(f).read_text().splitlines()
 return int(i)<=len(lines) and lines[int(i)-1].strip()==s.strip()
q=re.findall(r'^- `(docs/.*?):(\d+)` (.*)$',(e/'REVIEW-QUEUE.md').read_text(),re.M)
print('queue',len(q),sum(loc(*r) for r in q),sum(loc(old.get(f[5:],f),i,s) for f,i,s in q))
print('matrix',len(rr),len(d))
for k,r in d.items():
 f,p,i=re.fullmatch(r'\[(.*?)\]\((.*?)\) L(\d+)',r[1]).groups()
 assert (g/p).resolve()==Path(f).resolve() and 0<int(i)<=len(Path(f).read_text().splitlines()),k
 if k in [f'DOC-{j:03}' for j in range(14,21)]:assert r[3] in Path(f).read_text().splitlines()[int(i)-1]
PY
```

Expected local differences from the input manifest are the two governance documents. The check covers source paths, line bounds, historical quotes, queue locators and counts. It does not establish full semantic coverage. W3 remains open for remaining original rows, substantive queue classification, atomicity, ADR applicability, verification specificity, historical reconciliation and owner review. No feature tests or experiments ran. RED is inapplicable to documentation review.
