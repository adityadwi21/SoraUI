/**
 * Writes the prop tables of the docs from the component types.
 *
 *   node scripts/generate-props.mjs          update src/registry/props.json
 *   node scripts/generate-props.mjs --check  fail when it is out of date
 *
 * A description comes from the JSDoc of the prop, or else from
 * prop-descriptions.json, by "Part.prop" and then by "prop".
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SOURCE = path.resolve(HERE, "../../../packages/react/src");
const OUTPUT = path.resolve(HERE, "../src/registry/props.json");
const REGISTRY = path.resolve(HERE, "../../../registry/registry.json");

const SKIPPED = new Set(["children", "className", "style"]);
const registry = JSON.parse(readFileSync(REGISTRY, "utf8"));
const descriptions = JSON.parse(
  readFileSync(path.join(HERE, "prop-descriptions.json"), "utf8"),
);

const entries = [
  ...registry.components.map(({ name }) => ({
    id: name,
    source: `components/${name}/${name}.tsx`,
    types: `components/${name}/${name}.types.ts`,
  })),
  ...registry.blocks.map(({ id, category }) => ({
    id,
    source: `blocks/${category}/${id}.tsx`,
    types: `blocks/${category}/${id}.tsx`,
  })),
].map(({ id, source, types }) => ({
  id,
  source: path.join(SOURCE, source),
  types: path.join(SOURCE, types),
}));

for (const { source, types } of entries) {
  for (const file of [source, types]) {
    if (!existsSync(file)) throw new Error(`Missing file: ${file}`);
  }
}

const program = ts.createProgram(
  entries.flatMap(({ source, types }) => [source, types]),
  {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
    strict: true,
    target: ts.ScriptTarget.ES2020,
  },
);
const checker = program.getTypeChecker();

const oneLine = (text) =>
  text
    .replace(/\s+/g, " ")
    .replace(/([({<[]) /g, "$1")
    .replace(/,? ([)}>\]])/g, (match, close) => (close === "}" ? " }" : close))
    .replace(/\{(?=\w)/g, "{ ")
    .replace(/^\| /, "")
    .trim();

/** Defaults set while destructuring, as { Part: { prop: "default" } }. */
function readDefaults(file) {
  const defaults = {};
  const visit = (node, owner) => {
    if (
      (ts.isVariableDeclaration(node) || ts.isFunctionDeclaration(node)) &&
      node.name &&
      ts.isIdentifier(node.name) &&
      /^[A-Z]/.test(node.name.text)
    ) {
      owner = node.name.text;
    }
    if (owner && ts.isBindingElement(node) && node.initializer) {
      const name = (node.propertyName ?? node.name).getText();
      (defaults[owner] ??= {})[name] ??= oneLine(node.initializer.getText());
    }
    node.forEachChild((child) => visit(child, owner));
  };
  visit(program.getSourceFile(file));
  return defaults;
}

/** Names of unions of plain values are replaced by the values. */
function printType(symbol, declaration) {
  const type = checker.getNonNullableType(
    checker.getTypeOfSymbolAtLocation(symbol, declaration),
  );
  const isLiterals =
    type.isUnion() && type.types.every((part) => part.isStringLiteral());
  if (isLiterals) {
    return type.types.map((part) => JSON.stringify(part.value)).join(" | ");
  }
  return oneLine(declaration.type?.getText() ?? "unknown")
    .replace(/ \| undefined$/, "")
    .replace(/^\((\([^()]*\) => [^()]+)\)$/, "$1");
}

/** Types that several components share, and where each one shows them. */
const SHARED = [
  { types: "components/menu/menu.types.ts" },
  { types: "components/drawer/drawer.types.ts", only: "sheet" },
].map(({ types, only }) => ({ types: path.join(SOURCE, types), only }));

const undocumented = [];

function readProps({ id, source, types }) {
  const files = new Set([
    types,
    ...SHARED.filter(({ only }) => !only || only === id).map(
      ({ types }) => types,
    ),
  ]);
  const defaults = readDefaults(source);
  const file = program.getSourceFile(types);
  const rows = [];

  file.forEachChild((node) => {
    const isType =
      ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node);
    if (!isType || !/Props$/.test(node.name.text)) return;
    const part = node.name.text.replace(/Props$/, "");
    // Skips helper types, such as the two shapes of one component's props.
    if (!isComponent(source, part)) return;

    const type = checker.getTypeAtLocation(node.name);
    const variants = type.isUnion() ? type.types : [type];
    const seen = new Map();
    for (const variant of variants) {
      for (const symbol of checker.getPropertiesOfType(variant)) {
        const declaration = symbol.declarations?.[0];
        if (
          !files.has(
            path.normalize(declaration?.getSourceFile().fileName ?? ""),
          )
        )
          continue;
        if (SKIPPED.has(symbol.name)) continue;
        const printed = printType(symbol, declaration);
        const known = seen.get(symbol.name);
        if (known) {
          if (!known.type.split(" | ").includes(printed))
            known.type += ` | ${printed}`;
          continue;
        }
        const jsdoc = oneLine(
          ts.displayPartsToString(symbol.getDocumentationComment(checker)),
        ).replace(/,? \(?default: [^)]*\)?$/, "");
        const description =
          descriptions[`${part}.${symbol.name}`] ??
          (jsdoc || descriptions[symbol.name]);
        if (!description)
          undocumented.push(`${part}.${symbol.name}: ${printed}`);
        const fallback = defaults[part]?.[symbol.name];
        seen.set(symbol.name, {
          part,
          name: symbol.name,
          type: printed,
          ...(fallback && fallback !== "undefined" && { default: fallback }),
          description: description ?? "",
          ...(!(symbol.flags & ts.SymbolFlags.Optional) && { required: true }),
        });
      }
    }
    rows.push(...seen.values());
  });
  return rows;
}

function isComponent(source, part) {
  const module = checker.getSymbolAtLocation(program.getSourceFile(source));
  return checker.getExportsOfModule(module).some(({ name }) => name === part);
}

const props = Object.fromEntries(
  entries.map((entry) => [entry.id, readProps(entry)]),
);

if (undocumented.length > 0) {
  console.error(
    `Add these to prop-descriptions.json:\n${undocumented.join("\n")}`,
  );
  process.exitCode = 1;
} else {
  const output = `${JSON.stringify(props, null, 2)}\n`;
  if (!process.argv.includes("--check")) {
    writeFileSync(OUTPUT, output);
  } else if (!existsSync(OUTPUT) || readFileSync(OUTPUT, "utf8") !== output) {
    console.error("props.json is out of date. Run: pnpm generate:props");
    process.exitCode = 1;
  }
}
