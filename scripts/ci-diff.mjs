import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { reviewDiff } from "./ci-policy.mjs";
const base = process.env.BASE_SHA;
assert.match(base, /^[a-f0-9]{40}$/);
const diff = execFileSync(
  "git",
  [
    "diff",
    "--no-ext-diff",
    "--no-textconv",
    "--no-renames",
    "--unified=0",
    base,
    "HEAD",
    "--",
  ],
  { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 },
);
let file;
let count = 0;
for (const line of diff.split("\n")) {
  if (line.startsWith("diff --git ")) {
    file = line.slice("diff --git a/".length).split(" b/")[0];
    if (
      /^(scripts\/|tests\/|\.github\/|\.husky\/|AGENTS\.md|docs\/|package\.json|pnpm-|.*config\.|.*\.(spec|test)\.)/.test(
        file,
      )
    )
      count++;
  }
  if (file && !file.endsWith(".md") && reviewDiff(line, file)) {
    console.log("Protected change requires review", JSON.stringify(file));
    process.exitCode = 1;
  }
}
console.log("Protected paths requiring owner review:", count);
