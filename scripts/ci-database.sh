#!/usr/bin/env bash
set -euo pipefail
test "$GITHUB_REPOSITORY" = dneprogall/quote-builder
test "$GITHUB_EVENT_NAME" = pull_request
test "$RUNNER_ENVIRONMENT" = github-hosted
test -S /var/run/docker.sock
tools=$(mktemp -d "$RUNNER_TEMP/qb-db.XXXXXXXX")
curl -qfsSL --max-time 120 https://github.com/supabase/cli/releases/download/v3.7.0/supabase_3.7.0_linux_amd64.tar.gz -o "$tools/cli.tgz"
echo "d2e87eaf79f96dce47c3fbfb116e0e83afdd8d4bc8c5ef83261d4eb074e6b3c1  $tools/cli.tgz" | sha256sum -c -
tar -xzf "$tools/cli.tgz" -C "$tools" supabase
engine=$(docker --host unix:///var/run/docker.sock info --format '{{.ID}}')
PATH="$tools:$PATH" QB_DB_ENGINE="$engine" pnpm test:db --target=github-hosted
