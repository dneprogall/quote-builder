#!/usr/bin/env bash
set -euo pipefail
test "$RUNNER_ENVIRONMENT" = github-hosted
test "$(uname -sm)" = 'Linux x86_64'
test "$(git rev-parse HEAD)" = "$GITHUB_SHA"
echo "Integration revision $GITHUB_SHA"
tools=$(mktemp -d "$RUNNER_TEMP/qb.XXXXXXXX")
cd "$tools"
curl -qfsSL --max-time 120 https://nodejs.org/dist/v26.15.1/node-v26.15.1-linux-x64.tar.xz -o node.tar.xz
echo '382e7f8a496c242fcfa2063d23d7904cb5b0629a6cb059e26548f047511e41ae  node.tar.xz' | sha256sum -c -
tar -xJf node.tar.xz --strip-components=1 node-v26.15.1-linux-x64/bin/node
curl -qfsSL --max-time 120 https://registry.npmjs.org/@pnpm/exe.linux-x64/-/exe.linux-x64-12.30.1.tgz -o pnpm.tgz
test "$(openssl dgst -sha512 -binary pnpm.tgz | openssl base64 -A)" = 'WMPwIwsKex7d1yHcJt+cbaDV3cgqG26kVf3+0D4lk0UbjdPwi2OpTh2lj7XaeC9yLvcY4ymwwDaK6P+TLrP5aQ=='
tar -xzf pnpm.tgz --strip-components=1 -C bin package/pnpm
test "$(bin/node -v)" = v26.15.1
test "$(bin/pnpm -v)" = 12.30.1
echo "$tools/bin" >> "$GITHUB_PATH"
