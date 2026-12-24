import { execFileSync } from "node:child_process";
import { ESLint } from "eslint";
import * as prettier from "prettier";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
const paths = git(
  "diff",
  "--cached",
  "--name-only",
  "--diff-filter=ACMRT",
  "-z",
)
  .split("\0")
  .filter(Boolean);
const eslint = new ESLint();
const formatter = await eslint.loadFormatter("stylish");

for (const filePath of paths) {
  const code = /\.[cm]?[jt]sx?$/.test(filePath);
  const info = await prettier.getFileInfo(filePath, {
    ignorePath: [".gitignore", ".prettierignore"],
  });
  if (!code && (!info.inferredParser || info.ignored)) continue;
  const text = git("show", ":" + filePath);
  if (code) {
    const results = await eslint.lintText(text, { filePath });
    if (results.some((r) => r.errorCount || r.warningCount)) {
      console.error(formatter.format(results));
      process.exitCode = 1;
    }
  }
  if (
    info.inferredParser &&
    !info.ignored &&
    !(await prettier.check(text, { filepath: filePath }))
  ) {
    console.error("Prettier:", filePath);
    process.exitCode = 1;
  }
}
