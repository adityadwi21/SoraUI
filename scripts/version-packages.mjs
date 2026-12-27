/**
 * `pnpm version-packages`: prepares a release from the files in `.changeset`.
 *
 * Changesets picks the version and bumps the workspace packages, which share
 * one version. This script then writes the notes to the root CHANGELOG.md and
 * updates the places Changesets does not know about. It publishes nothing; the
 * `v*` tag does that through .github/workflows/release.yml.
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseChangeset, releaseChangelog } from "./release-notes.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(ROOT, path), "utf8");
const versionOf = (path) => JSON.parse(read(path)).version;

// Files that show the current version. The docs changelog page is written by
// hand, because it tells the story of a release instead of listing it.
const VERSIONED = [
  "package.json",
  "registry/registry.json",
  "README.md",
  "apps/docs/src/components/docs-layout.tsx",
  "apps/docs/src/pages/home-page.tsx",
  "apps/docs/src/pages/guides/migration-page.tsx",
  "apps/docs/src/pages/guides/mcp-guide-page.tsx",
  "apps/docs/src/pages/guides/theming-page.tsx",
];

const changesets = readdirSync(join(ROOT, ".changeset"))
  .filter((name) => name.endsWith(".md") && name !== "README.md")
  .sort()
  .map((name) => parseChangeset(read(`.changeset/${name}`)));
if (changesets.length === 0) {
  console.error("No changesets found. Add one with `pnpm changeset`.");
  process.exit(1);
}

const previous = versionOf("package.json");
execFileSync("pnpm", ["exec", "changeset", "version"], {
  cwd: ROOT,
  stdio: "inherit",
});
const version = versionOf("packages/react/package.json");

const outdated = [];
for (const path of VERSIONED) {
  const source = read(path);
  // Not part of a longer version, such as 10.2.0 or 0.2.0-rc.1
  const pattern = new RegExp(
    `(?<![\\d.])${previous.replaceAll(".", "\\.")}(?![\\d.-])`,
    "g",
  );
  const updated = source.replace(pattern, version);
  if (updated === source) outdated.push(path);
  writeFileSync(join(ROOT, path), updated);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(ROOT, "CHANGELOG.md"),
  releaseChangelog(read("CHANGELOG.md"), changesets, version, today),
);

console.log(`\nPrepared ${version} (was ${previous}).`);
if (outdated.length > 0) {
  console.error(`No version ${previous} found in: ${outdated.join(", ")}`);
  process.exitCode = 1;
}
console.log("Still to do: apps/docs/src/pages/guides/changelog-page.tsx");
