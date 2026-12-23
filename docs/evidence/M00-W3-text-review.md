---
id: EVID-M00-W3-TEXT-20261218
title: Business text and design review
type: evidence
status: Draft
scope: M00 / W3 / business text, component behavior and design queue
---
# Business text and design review on 2026-12-18

The owner accepted [CR-0009](../governance/CR-0009.md). [PRD-019 through PRD-032](../governance/requirements-traceability.md) cover normalization and clearing. The form owns raw text under ADR-0003. Both adapters receive the same normalized business values under ADR-0007. ADR-0005 still governs atomic quote saves and conflicts. ADR-0011 applies to rendering saved data.

## Boundary review

| Input or event | Expected observation for future verification |
|---|---|
| Client name `  Анна  Ли  ` | The submitted name retains both spaces between words. A failed save leaves all typed spaces in the control. |
| Multiline notes | Trim the whole value once. Keep interior blank lines and indentation on the next nonblank line. |
| Existing manual number with padding | Check uniqueness using the trimmed value for the same owner. Case comparison remains a separate contract question. |
| Optional phone cleared or omitted | Clearing writes null. Where partial updates exist, omission preserves the previous value. Compare real local readback with demo. |
| Missing business email | Ordinary save remains available. PDF export stays blocked. [CR-0010](../governance/CR-0010.md) is a proposal for format validation. |

## Additional queue review

Physical lines in the archived [review queue](M00-W3-source-corrections/REVIEW-QUEUE.md) exclude rows covered by the previous three passes. The dispositions identify review work and prospective checks. They confer no visual approval.

| Lines | Disposition |
|---|---|
| 251, 267, 276, 286, 299 | Table headings provide context only. |
| 253–266 | DS-021 through DS-034 add one specific check per component family under ADR-0012. DS-002 through DS-004 still govern usage, stories and behavioral evidence. Remaining compound obligations need individual review. |
| 269–273, 275 | DS-W1 through DS-W5 and DS-W7 sequence design work. These rows cannot change task dependencies or authorize unused primitives. DS-W6 was in the dashboard pass. |
| 278–282 | Inspect semantic theme mappings, focus, Cyrillic text, spacing, elevation and reduced motion in stories. DS-016 through DS-020 leave exact values open. |
| 283 | Preserve the 1024 CSS pixel sidebar threshold. Other breakpoints and exact token values require reconciliation. Test widths cannot establish product breakpoints. |
| 284 | Compare raw and submitted text under CR-0009. Separately verify duplicate submit prevention, localized toast and persistent errors, explicit confirm and cancel. |
| 288–289 | Check synthetic landing screenshots, demo entry with the backend unavailable and the pre-signup warning. Keep production auth out of preview. |
| 291–293 | Compare list and detail flows with CR-0008. Verify mobile cards, related quotes, blocked deletion and single-currency total sorting. |
| 294–296 | Compare saved details, editor and preview. Check reorder identity, dirty navigation, live contacts and export after save. No print action. |
| 297–298 | Check readonly account email, demo-only reset, protected recovery and absence of private data. Password change remains gated by VAL-006. |
| 303–305 | Both quote list references remain pending. Palette inspiration supplies no approval or exact dimensions. UX-019 through UX-024 govern review evidence. |

## Evidence and handoff

Documentation review on macOS arm64, branch `master`, input `918365067824cda2099e3a79430ed7edfa512cd3` with existing W3 edits. Input matrix SHA-256 was `a810ebcd694abc8b7d6bd66371f26f2ecc627ece743e1e6bf433c58a8259900f`.

The [navigation review](M00-W3-navigation-review.md) and preceding passes covered 363 entries. This review brings the total to 408 of 558. The other 150 entries, atomic coverage, ADR applicability, verification detail and historical gaps remain open. No application RED, runtime, visual, database or PDF verification was performed in planning. EB-001 remains pending.

Passed on 2026-12-18. `git diff --check` and Python standard-library checks verified 925 unique matrix IDs and source locations, the unchanged 897-row prefix, all 28 new row locations, 45 distinct design entries and relative links across 40 local documents. The previous calendar, routing and F01–F06 arithmetic checks also passed.
