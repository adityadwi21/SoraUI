import { dirname, join, posix, relative } from "path";
import componentSources from "./component-sources.json";

/** Source files of @soraui/react, keyed by their path inside its src folder. */
const SOURCES: Record<string, string> = componentSources;

export type SourceKind = "component" | "block" | "template";

/** Absolute output folder of each kind of source. */
export type OutputDirs = Record<SourceKind, string>;

export interface OutputFile {
  path: string;
  code: string;
}

const IMPORT = /(\bfrom\s+")([^"]+)(")/g;

/**
 * The theme context has to be the instance that ThemeScope provides, so this
 * module is imported from the package instead of being copied.
 */
const PACKAGE_MODULES: Record<string, string> = {
  "theme/theme-scope": "@soraui/react",
};

function findEntry(kind: SourceKind, id: string): string {
  const entry =
    kind === "component"
      ? `components/${id}/${id}.tsx`
      : kind === "template"
        ? `templates/${id}-template.tsx`
        : Object.keys(SOURCES).find(
            (path) => path.startsWith("blocks/") && path.endsWith(`/${id}.tsx`),
          );
  if (!entry || !(entry in SOURCES)) {
    throw new Error(`No source code is bundled for ${kind} "${id}".`);
  }
  return entry;
}

/** Where a source file is written. Each component keeps its flat file name. */
function outputPath(source: string, dirs: OutputDirs): string {
  const file = posix.basename(source);
  switch (source.split("/")[0]) {
    case "components":
      return join(dirs.component, file);
    case "utils":
      return join(dirs.component, "utils", file);
    case "blocks":
      return join(dirs.block, file);
    default:
      return join(dirs.template, file.replace("-template.tsx", ".tsx"));
  }
}

/**
 * Collects the source of the given items and of everything they import, with
 * the imports rewritten to the project's folders.
 */
export function collectSources(
  kind: SourceKind,
  ids: string[],
  dirs: OutputDirs,
): { files: OutputFile[]; packages: string[] } {
  const queue = new Set(ids.map((id) => findEntry(kind, id)));
  const files: OutputFile[] = [];
  const packages = new Set<string>();

  // A Set also visits the entries that are added while it is iterated.
  for (const source of queue) {
    const path = outputPath(source, dirs);
    let code = SOURCES[source]!.replace(
      IMPORT,
      (_, before: string, spec: string, after: string) => {
        if (!spec.startsWith(".")) {
          packages.add(spec);
          return before + spec + after;
        }
        const module = posix.join(posix.dirname(source), spec);
        const packageName = PACKAGE_MODULES[module];
        if (packageName) {
          packages.add(packageName);
          return before + packageName + after;
        }
        const target = [`${module}.tsx`, `${module}.ts`].find(
          (candidate) => candidate in SOURCES,
        );
        if (!target) {
          throw new Error(`${source} imports "${spec}", which is not bundled.`);
        }
        queue.add(target);
        const rel = relative(dirname(path), outputPath(target, dirs))
          .replace(/\\/g, "/")
          .replace(/\.tsx?$/, "");
        return before + (rel.startsWith(".") ? rel : `./${rel}`) + after;
      },
    ).trimStart();
    if (source.endsWith(".tsx") && !code.startsWith('"use client"')) {
      code = `"use client";\n\n${code}`;
    }
    files.push({ path, code });
  }

  return { files, packages: [...packages] };
}
