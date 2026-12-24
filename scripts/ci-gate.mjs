import { writeFileSync } from "node:fs";
import { checkResults } from "./ci-policy.mjs";

const results = JSON.parse(process.env.RESULTS);
const passed = checkResults(results);
const summary = {
  integration: process.env.GITHUB_SHA,
  head: process.env.HEAD_SHA,
  passed,
  jobs: {},
};
for (const [name, { result }] of Object.entries(results)) {
  if (
    !/^[a-z]+$/.test(name) ||
    !["success", "failure", "cancelled", "skipped"].includes(result)
  )
    throw Error("Unknown job or result");
  summary.jobs[name] = result;
}
console.log(summary);
writeFileSync("quality.json", JSON.stringify(summary, null, 2), { flag: "wx" });
if (!passed) process.exitCode = 1;
