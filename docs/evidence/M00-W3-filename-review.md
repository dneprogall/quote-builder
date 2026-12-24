---
id: EVID-M00-W3-FILENAME-20261219
title: Filename, accessibility and technical verification review
type: evidence
status: Draft
scope: M00 / W3 / CR-0020 and requirement-specific checks
---
# Filename, accessibility and technical verification review

The owner approved [CR-0020](../governance/CR-0020.md) on 2026-12-19. The [feature](../product/features/pdf-export.md) and [exporter](../integrations/pdf-exporter.md) now reference the same rules. The following observations are planned for the [traceability matrix](../governance/requirements-traceability.md).

| Existing anchors | Disposition |
|---|---|
| PDF-015, PDF-020–021 | Compare the suggested name to the confirmed revision before any browser adjustment. PDF-028–033 independently cover the source, locale and unchanged values in storage, UI, preview and output. |
| QTE-099, PDF-027 | Preserve spelling and punctuation in document content. PDF-034–038 apply replacement and trimming only to the filename. |
| PRD-029, PDF-039–043 | A saved slash-only number needs a fallback filename. A literal underscore survives. A cleared manual number still fails validation. Inspect browser handling of repeated names separately. |
| A11Y-001–002, A11Y-004 | A11Y-001 is a document convention. A11Y-029–036 separate semantics, structure, instructions, keyboard and focus. A11Y-037–038 distinguish reflow from text resizing. |
| CLT-021, ARC-125, QTE-045 | [Performance](../architecture/performance.md) L27 covers both lists. QTE-119 records the quote debounce separately from client timing and obsolete response suppression. Match semantics remain proposed in [CR-0021](../governance/CR-0021.md). |

Revised 89 verification methods. PDF-020–021 cover both names. A11Y-001–008 and A11Y-010–012 distinguish manual observations and contrast categories. ARC-080–123 separate feedback, allowed imports, environment selection, state ownership, adoption evidence, field metrics, bundle measurements and reference timings. SEC-006–037 distinguish boundary validation, cleanup, disclosure handling, deployment evidence and real local authorization checks. ADR references describe applicability only. Deployment, experiments and external transfers require their own authorization.

## Documentation evidence

2026-12-19, Darwin arm64, Python 3.14.3, master at `918365067824cda2099e3a79430ed7edfa512cd3` plus local W3 work. Used `git status -sb`, `git rev-parse HEAD`, `git diff --check` and inline `python3` checks. The matrix has 1,169 unique seven-column records with in-range source lines. Checked the 27 added IDs and revised methods. The SHA-256 of newline-joined Python list representations of the first 1,142 records excluding verification column six remained `3868f942aae325c398653b7ef0f527bfaaa93eb0fbc7ac6ab0c84892878cec3a`. Relative Markdown file targets and trailing whitespace were checked using `git ls-files -m -o --exclude-standard docs`.

Documentation checks passed. Runtime, browser, PDF, database and infrastructure checks are Not Run. W3-OI-02 and W3-OI-03 remain open for other compound obligations and shared verification wording, including backup, CI and release evidence. No task status, baseline or acceptance changed.
