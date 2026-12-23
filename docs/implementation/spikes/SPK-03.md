---
id: SPK-03
title: SPK-03 — GitHub Free controls
type: procedural
status: Draft
scope: QuoteBuilder P0
---
# SPK-03 — GitHub Free controls

VAL: VAL-003

Gate: A / before relying on controls

## Objective and constraints
GitHub Free controls. Public repo rules, Actions quotas, required checks.

## Acceptance criteria
- Document support and test controls in authorized repository.
- Record official source URLs and access dates where applicable, exact candidate versions, environment, commands, observed results and limitations.
- Record affected tasks and recommendation; obtain owner approval for adoption where required.

## Evidence
On 2026-12-19 the owner authorized creation of the public `dneprogall/quote-builder-w4-checks` repository and the synthetic GitHub controls experiment in the [eligibility review](../../evidence/M00-W4-eligibility-review.md). Only synthetic commits, test pull requests, workflow runs and protection settings belong in this sandbox. Do not copy local source, history, documentation or credentials. The separate public project destination is `dneprogall/quote-builder`. Its creation and publication are outside this experiment.

The [2026-12-21 sandbox results](../../evidence/M00-W4-github-controls.md) confirm plan, protection settings, positive and negative checks and conversation resolution. Passed for sandbox eligibility. After the owner-reviewed PR 5 merge, GitHub blocked stale PR 1 until the branch was updated and fresh checks passed. Check effective controls again on the project repository before relying on them.
