/** Source of @soraui/react, loaded only when someone opens the Manual tab. */
const SOURCES = import.meta.glob<string>(
  [
    "../../../../packages/react/src/components/*/*.{ts,tsx}",
    "../../../../packages/react/src/utils/*.{ts,tsx}",
    "!**/*.test.tsx",
    "!**/index.ts",
  ],
  { query: "?raw", import: "default" },
);

const ROOT = "../../../../packages/react/src/";
const IMPORT = /(\bfrom\s+")([^"]+)(")/g;

export interface SourceFile {
  /** Path inside the project's components/ui folder. */
  path: string;
  code: string;
}

export interface ComponentSource {
  files: SourceFile[];
  /** npm packages the files import, without React itself. */
  packages: string[];
}

/** Resolves `../popover/popover` as imported from `components/date-picker/`. */
function resolve(from: string, spec: string): string {
  const parts = from.split("/").slice(0, -1);
  for (const part of spec.split("/")) {
    if (part === "..") parts.pop();
    else if (part !== ".") parts.push(part);
  }
  return parts.join("/");
}

/** `soraui add` keeps components flat and puts helpers in `utils/`. */
function outputPath(source: string): string {
  const file = source.split("/").pop()!;
  return source.startsWith("utils/") ? `utils/${file}` : file;
}

/**
 * The files `soraui add <id>` writes: the component, plus every file it
 * imports, with the imports pointing at their new places.
 */
export async function loadComponentSource(
  id: string,
): Promise<ComponentSource> {
  const queue = new Set([`components/${id}/${id}.tsx`]);
  const files: SourceFile[] = [];
  const packages = new Set(["@soraui/react"]);

  // A Set also visits the entries that are added while it is iterated.
  for (const source of queue) {
    const load = SOURCES[ROOT + source];
    if (!load) throw new Error(`No source found for ${source}`);

    const code = (await load()).replace(
      IMPORT,
      (_, before: string, spec: string, after: string) => {
        if (!spec.startsWith(".")) {
          if (spec !== "react") packages.add(spec);
          return before + spec + after;
        }
        const module = resolve(source, spec);
        // ThemeScope and its context have to stay one shared instance.
        if (module === "theme/theme-scope") {
          return `${before}@soraui/react${after}`;
        }
        const target = [`${module}.tsx`, `${module}.ts`].find(
          (path) => ROOT + path in SOURCES,
        );
        if (!target) throw new Error(`${source} imports ${spec}`);
        queue.add(target);
        const path = outputPath(target).replace(/\.tsx?$/, "");
        return `${before}./${path}${after}`;
      },
    );
    files.push({ path: outputPath(source), code });
  }

  return { files, packages: [...packages] };
}
