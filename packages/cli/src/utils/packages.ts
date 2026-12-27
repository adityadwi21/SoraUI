import { existsSync, readFileSync } from "fs";
import { dirname, join } from "path";
import { VERSION } from "./version";

/** Reads a JSON file, or returns undefined when it is absent or invalid. */
function readJson(path: string): any {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return undefined;
  }
}

function isOlder(version: string, than: string): boolean {
  const a = version.split(/[.-]/).map(Number);
  const b = than.split(/[.-]/).map(Number);
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i]! < b[i]!;
  }
  return false;
}

/** Version in the nearest node_modules, so hoisted workspaces work too. */
function installedVersion(cwd: string, name: string): string | undefined {
  for (let dir = cwd; ; dir = dirname(dir)) {
    const manifest = readJson(join(dir, "node_modules", name, "package.json"));
    if (manifest) return manifest.version;
    if (dir === dirname(dir)) return undefined;
  }
}

/**
 * Whether the project's own Tailwind can read `@soraui/react/tailwind.css`,
 * which needs Tailwind v4 and a @soraui/react that has the file.
 */
export function usesTailwind4(cwd: string): boolean {
  const manifest = readJson(join(cwd, "package.json"));
  const range =
    manifest?.dependencies?.tailwindcss ??
    manifest?.devDependencies?.tailwindcss;
  if (!range) return false;
  const version = installedVersion(cwd, "tailwindcss") ?? String(range);
  const react = installedVersion(cwd, "@soraui/react");
  return (
    Number(version.match(/\d+/)?.[0]) >= 4 &&
    !(react && isOlder(react, VERSION))
  );
}

/**
 * Command that installs the packages the project still needs, or undefined
 * when it has them all. SoraUI packages also have to be as new as this CLI,
 * because the copied sources can use what was added in the same release.
 */
export function getInstallCommand(
  packages: Iterable<string>,
  cwd: string,
): string | undefined {
  const manifest = readJson(join(cwd, "package.json"));
  const missing = [...packages].sort().filter((name) => {
    const version = installedVersion(cwd, name);
    if (version)
      return name.startsWith("@soraui/") && isOlder(version, VERSION);
    return !(
      manifest?.dependencies?.[name] ?? manifest?.devDependencies?.[name]
    );
  });
  if (missing.length === 0) return undefined;

  const has = (file: string) => existsSync(join(cwd, file));
  const install = has("pnpm-lock.yaml")
    ? "pnpm add"
    : has("yarn.lock")
      ? "yarn add"
      : has("bun.lock") || has("bun.lockb")
        ? "bun add"
        : "npm install";
  const specs = missing.map((name) =>
    name.startsWith("@soraui/") ? `${name}@latest` : name,
  );
  return `${install} ${specs.join(" ")}`;
}
