import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { inspect } from "./architecture.mjs";

const quote = "features/quotes/";
const ui = quote + "presentation/Page.tsx";
const core = quote + "domain/amount.ts";
const port = quote + "application/port.ts";
const base = {
  [core]: "export type Amount = string;",
  [port]:
    'import type { Amount } from "../domain/amount"; export type Save = (x: Amount) => void;',
  [ui]: 'import type { Save } from "../application/port"; import { Card } from "../../clients";',
  "features/clients/index.ts": 'export { Card } from "./presentation/Card";',
  "features/clients/presentation/Card.tsx":
    "export const Card = () => <section />;",
  "infrastructure/adapter.ts":
    'import type { Save } from "../features/quotes/application/port";',
  "shared/lib/a.ts": "export const a = 1;",
  "shared/lib/b.ts": 'import { a } from "./a";',
};
function check(files) {
  const root = mkdtempSync(join(tmpdir(), "qb-rules-"));
  try {
    for (const [file, source] of Object.entries({ ...base, ...files })) {
      const path = join(root, file);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, source);
    }
    return inspect(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
test("public exports, domain types and ports", () =>
  assert.deepEqual(check({}), []));
for (const [rule, file, source] of [
  ["public-entry", ui, 'export * from "../../clients/presentation/Card";'],
  ["public-entry", ui, 'import("../../clients/presentation/Card");'],
  ["cycle", "shared/lib/a.ts", 'import "./b";'],
  [
    "domain",
    core,
    'import type {Database} from "../../../generated/database.types";',
  ],
  ["domain", core, 'import {useState} from "react";'],
  ["provider", core, 'import type {User} from "@supabase/supabase-js";'],
  ["provider", port, 'import "@supabase/supabase-js";'],
  ["provider", ui, 'import "@supabase/supabase-js";'],
  ["application", port, 'import "../presentation/Page";'],
  ["presentation", ui, 'import "../../../infrastructure/adapter";'],
  [
    "infrastructure",
    "infrastructure/adapter.ts",
    'import "../features/clients/presentation/Card";',
  ],
  ["shared", "shared/lib/a.ts", 'import "../../features/clients";'],
  ["generated", core, 'import type {Database} from "./database.types";'],
  [
    "public-entry",
    quote + "infrastructure/client.ts",
    'import "../../clients/application/private";',
  ],
  ["storage", core, 'localStorage.getItem("x");'],
  ["control", ui, "const form=<input />;"],
  ["headless", ui, 'import "@radix-ui/react-dialog";'],
  ["color", ui, 'const block=<div style={{color:"#123456"}}/>;'],
  ["spacing", ui, 'const block=<div className="pt-[13px]"/>;'],
  ["duplicate", ui, "function Button(){return <div/>}"],
  ["color", quote + "screen.css", ".card {color: rgb(12, 13, 14)}"],
])
  test(rule + " " + source, () =>
    assert.ok(
      check({ [file]: source }).some((issue) =>
        issue.startsWith(rule + " " + file + " "),
      ),
    ),
  );
