---
id: EVID-M00-W3-LOCAL-20261217
title: Local package audit and first source review
type: evidence
status: Draft
scope: M00 / W3 / EB-001 proposed
---
# Local review on 2026-12-17

Planning and document review only under [local handoff](../implementation/local-handoff.md) steps 1–3 and [AGENTS](../../AGENTS.md) sections 2–3. TASK-0003 describes the work area. The preliminary [index](../implementation/task-index.md) and [graph](../implementation/dependency-graph.md) confer no execution authority. No task status, approval or normative wording changed.

## Input and results

macOS 26.7.3 arm64, Python 3.14.3. Both `git status --short --branch` and `git rev-parse HEAD` reported no repository. Input revision is the SHA-256 of PACKAGE-MANIFEST.json, `ec42a5923f81f0cf10f8e30524370ef2b6692c2edd4c6d228895f7b38f6f23f6`. This report is outside the original package.

- Passed for file integrity. All 198 listed hashes matched. All nine [assembly replacements](../governance/assembly-review.md) have W3 origins in the manifest. Earlier archive bytes were unavailable for comparison.
- Passed for structure. Both original files match the [register](../governance/consolidation-register.md) hashes and line counts (196 and 235). All 293 [crosswalk](M00-W3-source-corrections/ORIGINAL-SOURCE-CROSSWALK.md) rows match source number, locator, order and disposition. No unknown candidate IDs matched the check below. No DOC-014 through DOC-020 appeared in that candidate column.
- Partial semantic review. The input contains 159 rows marked “Candidate links”. Other labels include partial reviews. No semantic pass follows from matching IDs. The [matrix](../governance/requirements-traceability.md) remains preliminary.
- Blocked for implementation by [EB-001](../governance/engineering-baseline.md) and missing task authorization. No experiments, application tests or provider checks ran. RED is inapplicable to this evidence document.

## REC-08 and AM-11

SRC-01-ROW-010 and 092 (lines 17 and 192) both supersede the historical progress file. SRC-02 line 3 independently identifies checkboxes as selection. Register lines 35, 52 and 134, [documentation policy](../governance/documentation-policy.md) line 28 and AGENTS section 9 agree. DOC-007 covers document metadata only. Proposed trace for W5/W6 review under TASK-0005 and TASK-0006, with ADR-0022 as context:

1. Inspect a task lookup against the index, including a case with a conflicting historical checkbox. Only the index determines status.
2. Inspect a completion report for revision, checks, results and limitations. The report supplies evidence without changing the index. Neither check was executed against a completed task.

For AM-11, `rg -in 'MIT license|лицензи.{0,5}MIT|AM-11' docs` located [TASK-0011](../implementation/tasks/M01/TASK-0011.md) and the [R14 audit](M00-W3-source-corrections/R14-CORRECTIVE-AUDIT.md). The task requests MIT and a verified holder. The audit reports prior discussion. Neither supplies the original decision. Request a dated source if available or a new explicit owner decision on MIT and the holder. Preserve the provenance gap if a new decision is made.

## SRC-02 portfolio section

Reviewed the [checklist](../reference/original-sources/Portfolio_Engineering_Requirements_Checklist_v2%282%29.md) lines 227–235 against register section 5, [scope](../product/product-scope.md) line 17, [vision](../product/product-vision.md) line 12 and [infrastructure](../deployment/infrastructure.md) line 13. ADR-0004 and ADR-0016 are proposed. These are review recommendations. Checks in the last column remain pending.

| Row suffix | Finding for the matrix | Proposed verification |
|---|---|---|
| 285 | PRD-008 bounds the portfolio. Proposed ADR-0002 explicitly selects React for this app, consistent with the register. | Verify the chosen stack against the accepted decision and VAL-005 before dependency adoption. |
| 286 | Excluded for this app. Preserve the portfolio selection. | Inspect scope for accidental mobile deliverables. |
| 287 | Portfolio comparison needs evidence from other projects. Quote and client behavior alone cannot establish uniqueness. | Compare allocated scenarios across the portfolio when available. |
| 288 | INF-024 and PRD-006 exclude a custom backend. ARC-092 covers the managed private target. ADR-0004 applies. | Inspect the deployment inventory and private data path for an additional server. |
| 289 | INF-017 directly covers zero usage and recurring cost. INF-001 covers quota monitoring. The original candidates omit both. ADR-0016 applies. | Require VAL-001 evidence of limits and overage behavior before adoption. |
| 290 | Vision explicitly prioritizes engineering quality. The dashboard candidates do not express this principle. Flag for governance classification. | Inspect a scope decision for preservation of required quality checks when reducing features. |
| 291 | Infrastructure specifies a GitHub Free public repository. NAV-002 and PRD-004 do not establish visibility. Flag a separate trace under ADR-0016. | After authorization, inspect repository visibility and plan separately from VAL-003 controls. |
| 292 | PRD-008 and REC-02 exclude automatic sharing. PDF and CI candidates do not grant access. | Inspect project boundaries for unintended onboarding of other apps. |
| 293 | Rejected. INF-023 caps hosted projects without requiring provisioning. | Check resource inventory against the cap before any adoption. |

Continue W3-OI-01 with remaining source groups and W3-OI-03 with requirement-specific verification. W3-OI-05 remains open. See [open items](../governance/open-items.md) for the full set of blockers.

## Reproduce the structural checks from the package root

```sh
shasum -a 256 PACKAGE-MANIFEST.json
python3 - <<'PY'
from pathlib import Path
import hashlib,json,re,collections
def sha(f): return hashlib.sha256(Path(f).read_bytes()).hexdigest()
def read(f): return Path(f).read_text()
m=json.loads(read('PACKAGE-MANIFEST.json'))
print('Manifest',len(m),'mismatches',[f for f in m if sha(f)!=m[f]['sha256']])
g='docs/governance/'
e='docs/evidence/M00-W3-source-corrections/'
over=re.findall(r'^\| (docs/[^ ]+) \|',read(g+'assembly-review.md'),re.M)
print('Overrides',len(over),'unexpected origins',[f for f in over if m[f]['source']!='M00-W3-source-corrections.zip'])
reg=read(g+'consolidation-register.md')
for f in Path('docs/reference/original-sources').glob('*.md'):
 print(f.name,len(read(f).splitlines()),sha(f) in reg)
def rows(s): return [[v.strip() for v in l.split('|')[1:-1]] for l in s.splitlines() if l.startswith('| ')]
a,b=reg.split('## 4. ')[1].split('## 5. ')
expected=[(i,r[0],r[j]) for i,s,j in [(1,a,1),(2,b.split('## 6. ')[0],3)] for r in rows(s) if r[0][:1].isdigit()]
x=[r for r in rows(read(e+'ORIGINAL-SOURCE-CROSSWALK.md')) if r[0].startswith('SRC-')]
actual=[(int(r[0][4:6]),r[1],r[2]) for r in x]
print('Register',len(expected),'crosswalk',len(x),'same ordered locators and dispositions',actual==expected)
print('Key errors',[r[0] for i,r in enumerate(x,1) if not r[0].endswith(f'-ROW-{i:03}')])
print(collections.Counter(r[-1].split(':')[0].split(';')[0] for r in x).most_common(8))
ids={r[0] for r in rows(read(g+'requirements-traceability.md'))}
print('Unknown IDs',sorted(set(re.findall(r'\b[A-Z0-9]+-\d{3}\b',' '.join(r[4] for r in x)))-ids))
print('Reserved references',[r[0] for r in x if re.search(r'DOC-0(1[4-9]|20)\b',r[4])])
PY
```
