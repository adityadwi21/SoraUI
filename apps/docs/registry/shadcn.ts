/**
 * The components in the format of the `shadcn` CLI, served as `/r/<name>.json`.
 * https://ui.shadcn.com/docs/registry/registry-item-json
 *
 * The code is what `@soraui/cli add` copies. The styles stay in the npm
 * package and are imported per component.
 */
import type { Plugin } from "vite";
import {
  collectSources,
  type SourceKind,
} from "../../../packages/cli/src/utils/sources";
import reactPackage from "../../../packages/react/package.json";
import registry from "../../../registry/registry.json";

const HOMEPAGE = "https://sora.agustinusaditya.my.id";
const SCHEMA = "https://ui.shadcn.com/schema";

// Not `@ui/`, where shadcn/ui keeps a button.tsx of its own
const FOLDER = "@components/soraui";
const DIRS = {
  component: FOLDER,
  block: `${FOLDER}/blocks`,
  template: `${FOLDER}/templates`,
};

const COMPONENTS = new Set(registry.components.map(({ name }) => name));
const PEERS: Record<string, string> = reactPackage.peerDependencies;

interface RegistryFile {
  path: string;
  // The CLI rewrites other types: with a Tailwind prefix, it would turn the
  // class "sora-button" into "tw:sora-button"
  type: "registry:file";
  target: string;
  content: string;
}

export interface RegistryItem {
  $schema: string;
  name: string;
  type: "registry:ui" | "registry:block" | "registry:style";
  title: string;
  description: string;
  dependencies: string[];
  files: RegistryFile[];
  css: Record<string, object>;
}

function withVersion(name: string): string {
  if (name.startsWith("@soraui/")) return `${name}@^${reactPackage.version}`;
  const range = PEERS[name];
  if (!range) throw new Error(`No version is known for "${name}".`);
  return `${name}@${range}`;
}

const themeImport = (id: string) =>
  `@import "@soraui/core/theme/presets/${id}.css"`;

/** In a layer, so that Tailwind classes win over the component styles. */
const styleImport = (component: string) =>
  `@import "@soraui/react/styles/${component}.css" layer(components.sora)`;

const toCss = (imports: string[]) =>
  Object.fromEntries(imports.map((rule) => [rule, {}]));

/** The components that the code of a block or template uses directly. */
function usedComponents(files: RegistryFile[]): string[] {
  const names = files
    .filter(({ target }) => /\/(blocks|templates)\//.test(target))
    .flatMap(({ content }) =>
      [...content.matchAll(/from\s+"\.\.\/([\w-]+)"/g)].map(([, id]) => id!),
    );
  return [...new Set(names)].filter((id) => COMPONENTS.has(id)).sort();
}

function toItem(
  kind: SourceKind,
  name: string,
  title: string,
  description: string,
): RegistryItem {
  const sources = collectSources(kind, [name], DIRS);
  const files = sources.files.map(({ path, code }): RegistryFile => {
    const target = path.replace(/\\/g, "/");
    return {
      path: target.replace(FOLDER, "components/soraui"),
      type: "registry:file",
      target,
      content: code,
    };
  });
  const packages = new Set([
    "@soraui/core",
    "@soraui/react",
    ...sources.packages.filter((id) => id !== "react" && id !== "react-dom"),
  ]);
  const styles = kind === "component" ? [name] : usedComponents(files);
  return {
    $schema: `${SCHEMA}/registry-item.json`,
    name,
    type: kind === "component" ? "registry:ui" : "registry:block",
    title,
    description,
    dependencies: [...packages].sort().map(withVersion),
    files,
    css: toCss([themeImport("sky"), ...styles.map(styleImport)]),
  };
}

const toTitle = (name: string) =>
  name.replace(
    /(^|-)(\w)/g,
    (_, dash, letter) => `${dash && " "}${letter.toUpperCase()}`,
  );

export function buildShadcnRegistry() {
  const items: RegistryItem[] = [
    ...registry.components.map(({ name, description }) =>
      toItem("component", name, toTitle(name), description),
    ),
    ...registry.blocks.map(({ id, name, description }) =>
      toItem("block", id, name, description),
    ),
    ...registry.templates.map(({ id, name, description }) =>
      toItem("template", id, name, description),
    ),
    ...registry.themes.map(({ id, label }): RegistryItem => ({
      $schema: `${SCHEMA}/registry-item.json`,
      name: `theme-${id}`,
      type: "registry:style",
      title: `${label} theme`,
      description: `The colors of the ${label} theme.`,
      dependencies: [withVersion("@soraui/core")],
      files: [],
      css: toCss([themeImport(id)]),
    })),
  ];
  const index = {
    $schema: `${SCHEMA}/registry.json`,
    name: "soraui",
    homepage: HOMEPAGE,
    items: items.map(({ $schema: _, files, ...item }) => ({
      ...item,
      files: files.map(({ content: _content, ...file }) => file),
    })),
  };
  return { index, items };
}

/** Adds `/r/registry.json` and `/r/<name>.json` to the docs site. */
export function shadcnRegistry(): Plugin {
  const render = () => {
    const { index, items } = buildShadcnRegistry();
    const pages = new Map<string, string>();
    pages.set("r/registry.json", JSON.stringify(index));
    for (const item of items)
      pages.set(`r/${item.name}.json`, JSON.stringify(item));
    return pages;
  };
  return {
    name: "shadcn-registry",
    generateBundle() {
      for (const [fileName, source] of render())
        this.emitFile({ type: "asset", fileName, source });
    },
    configureServer(server) {
      const pages = render();
      server.middlewares.use((req, res, next) => {
        const page = pages.get(req.url?.slice(1) ?? "");
        if (!page) return next();
        res.setHeader("Content-Type", "application/json");
        res.end(page);
      });
    },
  };
}
