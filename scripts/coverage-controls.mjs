import {
  realpathSync,
  mkdtempSync,
  mkdirSync,
  copyFileSync,
  readFileSync,
  writeFileSync,
  symlinkSync,
  rmSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";

const root = realpathSync(mkdtempSync(join(tmpdir(), "qb-coverage-")));
try {
  const file = (name, text) => writeFileSync(join(root, name), text);
  mkdirSync(join(root, "src/shared/lib"), { recursive: true });
  mkdirSync(join(root, "tests/unit"), { recursive: true });
  symlinkSync(resolve("node_modules"), join(root, "node_modules"), "dir");
  copyFileSync("vitest.config.ts", join(root, "vitest.config.ts"));
  file("package.json", '{"private":true,"type":"module"}');
  const cases = Array.from(
    { length: 19 },
    (_, n) => "case " + n + ": return " + n + ";",
  ).join("\n");
  for (const name of ["boundary", "neighbor"]) {
    file(
      "src/shared/lib/" + name + ".ts",
      "export function sample(n:number){ switch(n){\n" +
        cases +
        "\ndefault:return 19;}}",
    );
  }
  for (const count of [17, 16]) {
    file(
      "tests/unit/control.test.ts",
      `
 import {test,expect} from "vitest";
 import {sample} from "../../src/shared/lib/boundary";
 import {sample as neighbor} from "../../src/shared/lib/neighbor";
 test("independent branch inputs",()=>{
 for(let n=0;n<${count};n++)expect(sample(n)).toBe(n);
 for(let n=0;n<20;n++)expect(neighbor(n)).toBe(n);
 });
 `,
    );
    const result = spawnSync(
      process.execPath,
      [resolve("node_modules/vitest/vitest.mjs"), "run", "--coverage"],
      { cwd: root, encoding: "utf8" },
    );
    const output = result.stdout + result.stderr;
    if (result.status !== (count === 17 ? 0 : 1)) console.error(output);
    const report = JSON.parse(
      readFileSync(join(root, "coverage/coverage-summary.json"), "utf8"),
    );
    const branches = (name) =>
      report[join(root, "src/shared/lib", name + ".ts")].branches;
    assert.equal(branches("neighbor").pct, 100);
    assert.equal(branches("boundary").total, 20);
    assert.equal(branches("boundary").covered, count);
    assert.equal(result.status, count === 17 ? 0 : 1);
    if (count === 16)
      assert.match(output, /branches.*80.*85.*boundary|boundary.*80.*85/i);
    console.log(
      "Verified",
      count,
      "of 20 branches, neighbor 100%, expected exit",
      result.status,
    );
  }
} finally {
  rmSync(root, { recursive: true, force: true });
}
