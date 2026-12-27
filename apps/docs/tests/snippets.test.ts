/**
 * Compiles every snippet the docs show against the real component types, so an
 * example cannot use a prop, a part or an import that does not exist.
 */
import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { COMPONENT_DOCS } from "../src/registry/components";
import { BLOCK_DOCS } from "../src/registry/blocks";
import { TEMPLATE_DOCS } from "../src/registry/templates";
import { withImports } from "../src/registry/example-imports";
import {
  handleComposeRecipe,
  RECIPE_KEYS,
} from "../../../packages/mcp/src/tools/compose-recipe";
import {
  getImportSnippet,
  getMinimalUsageSnippet,
} from "../src/registry/usage-snippets";

const ROOT = path.resolve(__dirname, "..");

/** Turns a snippet (imports, statements, then JSX) into a module. */
function toModule(snippet: string): string {
  const imports: string[] = [];
  const body = snippet.replace(
    /^import (?:[\s\S]*?from )?"[^"]+";\n?/gm,
    (line) => {
      imports.push(line.trimEnd());
      return "";
    },
  );
  const jsxStart = body.search(/^</m);
  const statements = jsxStart < 0 ? body : body.slice(0, jsxStart);
  const jsx = jsxStart < 0 ? "" : body.slice(jsxStart);
  // A snippet that already is a whole module only needs its exports kept.
  if (/^export /m.test(body)) return `${imports.join("\n")}\n${body}`;
  return `${imports.join("\n")}
export default function Example() {
${statements}
return (<>${jsx}</>);
}`;
}

function compile(modules: Map<string, string>): string[] {
  const { config } = ts.readConfigFile(
    path.join(ROOT, "tsconfig.json"),
    ts.sys.readFile,
  );
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, ROOT);
  // Handlers in a usage snippet may be left for the reader to fill in.
  options.noUnusedLocals = true;
  options.noUnusedParameters = false;

  const host = ts.createCompilerHost(options);
  const { fileExists, readFile, getSourceFile } = host;
  host.fileExists = (file) => modules.has(file) || fileExists(file);
  host.readFile = (file) => modules.get(file) ?? readFile(file);
  host.getSourceFile = (file, target, ...rest) => {
    const code = modules.get(file);
    return code === undefined
      ? getSourceFile(file, target, ...rest)
      : ts.createSourceFile(file, code, target, true, ts.ScriptKind.TSX);
  };

  const program = ts.createProgram([...modules.keys()], options, host);
  return [...modules.keys()].flatMap((file) => {
    const source = program.getSourceFile(file)!;
    return [
      ...program.getSyntacticDiagnostics(source),
      ...program.getSemanticDiagnostics(source),
    ].map(
      (error) =>
        `${path.basename(file, ".tsx")}: ${ts.flattenDiagnosticMessageText(error.messageText, "\n")}`,
    );
  });
}

describe("Prop tables", () => {
  it("match the component types", () => {
    const script = path.join(ROOT, "scripts/generate-props.mjs");
    execFileSync(process.execPath, [script, "--check"], { stdio: "pipe" });
  }, 120_000);
});

describe("Docs snippets", () => {
  it("compile against the real component types", () => {
    const modules = new Map<string, string>();
    const add = (name: string, snippet: string) =>
      modules.set(path.join(ROOT, "src", `${name}.tsx`), toModule(snippet));

    for (const doc of COMPONENT_DOCS) {
      add(
        `usage-${doc.id}`,
        `${getImportSnippet(doc)}\n${getMinimalUsageSnippet(doc)}`,
      );
      for (const example of doc.examples) {
        add(`example-${doc.id}-${example.id}`, withImports(example.code));
      }
    }
    for (const doc of BLOCK_DOCS) add(`block-${doc.id}`, withImports(doc.code));
    for (const doc of TEMPLATE_DOCS)
      add(`template-${doc.id}`, withImports(doc.code));
    for (const recipe of RECIPE_KEYS) {
      // The React import is there for projects on the classic JSX runtime.
      const generatedCode = handleComposeRecipe({
        recipe,
      }).generatedCode.replace("import React from 'react';\n", "");
      modules.set(
        path.join(ROOT, "src", `recipe-${recipe}.tsx`),
        generatedCode,
      );
    }
    for (const file of ["README.md", "packages/react/README.md"]) {
      const text = readFileSync(path.resolve(ROOT, "../..", file), "utf8");
      const blocks = [...text.matchAll(/```tsx\n([\s\S]*?)```/g)];
      blocks.forEach(([, code], index) =>
        add(`${file.replace(/\W/g, "-")}-${index}`, code!),
      );
    }

    expect(compile(modules)).toEqual([]);
  }, 120_000);
});
