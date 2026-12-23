---
id: SPK-06
title: SPK-06 — Local Supabase CI
type: procedural
status: Draft
scope: QuoteBuilder P0
---
# SPK-06 — Local Supabase CI

VAL: —

Gate: B / M01

## Objective and constraints
Local Supabase CI. Docker local only, synthetic data, fail closed.

## Acceptance criteria
- Run local startup, migrations, tests and negative target check.
- Record official source URLs and access dates where applicable, exact candidate versions, environment, commands, observed results and limitations.
- Record affected tasks and recommendation; obtain owner approval for adoption where required.

## Evidence
Local scope authorized on 2026-12-22. [Tool preflight](../../evidence/M01-SPK-06-preflight.md) recorded. The owner accepted the four local versions on 2026-12-22. [Local lifecycle and negative controls](../../evidence/M01-SPK-06-local.md) passed. The owner authorized the separate public sandbox. [CI lifecycle and failure controls](../../evidence/M01-SPK-06-ci.md) passed on 2026-12-22. Use synthetic data; stop on unknown target, cost or unauthorized external action.
