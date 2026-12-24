import ts from "typescript";
import { relative, resolve, dirname } from "node:path";
import { readFileSync } from "node:fs";

export function inspect(root) {
  const issues = [];
  const graph = new Map();
  const local = (p) => relative(root, p).replaceAll("\\", "/");
  const options = {
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
  };
  for (const file of ts.sys.readDirectory(root, [
    ".ts",
    ".tsx",
    ".js",
    ".jsx",
    ".mjs",
    ".mts",
    ".css",
  ])) {
    const from = local(file);
    const text = readFileSync(file, "utf8");
    const imports = [];
    graph.set(from, imports);
    const [area, feature, part] = from.split("/");
    const layer = area === "features" ? part : area;
    const report = (rule, name) =>
      issues.push(rule + " " + from + " -> " + name);
    if (area === "features") {
      if (
        /#[\da-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\s*\(|\b(?:bg|text|border)-(?:red|blue|indigo|slate|gray)-\d+/i.test(
          text,
        )
      )
        report("color", "literal color");
      if (
        /\b(?:[pm][xytrbl]?|gap(?:-[xy])?)-\[|(?:padding|margin|gap)[\w-]*\s*:\s*["']?\d+[.\d]*px/i.test(
          text,
        )
      )
        report("spacing", "arbitrary spacing");
    }
    if (file.endsWith(".css")) continue;
    const source = ts.createSourceFile(
      file,
      text,
      ts.ScriptTarget.Latest,
      true,
    );
    function visit(node) {
      const spec =
        ts.isImportDeclaration(node) || ts.isExportDeclaration(node)
          ? node.moduleSpecifier
          : ts.isCallExpression(node) &&
              (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
                node.expression.getText(source) === "require")
            ? node.arguments[0]
            : ts.isImportTypeNode(node)
              ? node.argument.literal
              : undefined;
      if (spec && ts.isStringLiteralLike(spec)) {
        const name = spec.text;
        const result = ts.resolveModuleName(
          name,
          file,
          options,
          ts.sys,
        ).resolvedModule;
        const target =
          result && !result.isExternalLibraryImport
            ? local(result.resolvedFileName)
            : name;
        const to = target.startsWith(".")
          ? local(resolve(dirname(file), target))
          : target;
        imports.push(to);
        const [dest, other, segment] = to.split("/");
        const otherFeature =
          dest === "features" && (area !== "features" || feature !== other);
        const adapter = layer === "infrastructure";
        if (
          otherFeature &&
          !/^index\.[cm]?[jt]sx?$/.test(segment ?? "") &&
          area !== "infrastructure"
        )
          report("public-entry", name);
        if (
          area === "shared" &&
          ["app", "features", "infrastructure"].includes(dest)
        )
          report("shared", name);
        if (!adapter && area !== "app" && /^(@supabase\/|supabase$)/.test(name))
          report("provider", name);
        if (
          area === "features" &&
          /^(@radix-ui\/|radix-ui$|@headlessui\/)/.test(name)
        )
          report("headless", name);
        if (
          layer === "domain" &&
          /(^|\/)(generated|database[.]types|supabase)([./]|$)/i.test(to)
        )
          report("generated", name);
        const pureShared =
          dest === "shared" && ["lib", "contracts"].includes(other);
        if (
          layer === "domain" &&
          !pureShared &&
          !(dest === "features" && feature === other && segment === "domain") &&
          name !== "decimal.js"
        )
          report("domain", name);
        if (
          layer === "application" &&
          !pureShared &&
          !(
            dest === "features" &&
            ["domain", "application"].includes(segment) &&
            !otherFeature
          ) &&
          !/^features\/[^/]+\/index\./.test(to)
        )
          report("application", name);
        if (
          layer === "presentation" &&
          (["infrastructure", "app"].includes(dest) ||
            (dest === "features" &&
              ["domain", "infrastructure"].includes(segment)))
        )
          report("presentation", name);
        if (
          adapter &&
          (dest === "app" ||
            (dest === "features" &&
              !["domain", "application", "infrastructure"].includes(segment)) ||
            (dest === "shared" && other === "ui"))
        )
          report("infrastructure", name);
      }
      if (
        area === "features" &&
        (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
        /^(button|input|textarea|select)$/.test(node.tagName.getText(source))
      )
        report("control", node.tagName.getText(source));
      if (
        area === "features" &&
        (ts.isFunctionDeclaration(node) || ts.isVariableDeclaration(node)) &&
        node.name &&
        /^(Button|Input|Select|Dialog|Checkbox|TextField|Switch)$/.test(
          node.name.getText(source),
        )
      )
        report("duplicate", node.name.getText(source));
      if (
        ts.isIdentifier(node) &&
        ["domain", "application", "presentation"].includes(layer) &&
        [
          "localStorage",
          "sessionStorage",
          "indexedDB",
          "fetch",
          "XMLHttpRequest",
        ].includes(node.text)
      )
        report("storage", node.text);
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  if (!graph.size) throw new Error("No sources to inspect");
  const visiting = new Set(),
    done = new Set();
  function walk(file) {
    if (done.has(file)) return;
    if (visiting.has(file)) {
      issues.push(
        "cycle " +
          file +
          " -> " +
          [...visiting]
            .slice([...visiting].indexOf(file))
            .concat(file)
            .join(" -> "),
      );
      return;
    }
    visiting.add(file);
    for (const target of graph.get(file) ?? []) walk(target);
    visiting.delete(file);
    done.add(file);
  }
  for (const file of graph.keys()) walk(file);
  return issues;
}
if (process.argv[1] === import.meta.filename) {
  const failures = inspect(resolve("src"));
  for (const failure of failures) console.error(failure);
  if (failures.length) process.exitCode = 1;
}
