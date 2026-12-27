/**
 * Embeds the canonical registry and the real @soraui/react sources in the CLI,
 * so that `add` works offline and always matches the released components.
 */
import {
  copyFileSync,
  existsSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const cliDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const utilsDir = join(cliDir, "src/utils");
const reactSrc = join(cliDir, "../react/src");

copyFileSync(
  join(cliDir, "../../registry/registry.json"),
  join(utilsDir, "canonical-registry.json"),
);

const sources = {};
for (const dir of ["blocks", "components", "templates", "utils"]) {
  for (const file of readdirSync(join(reactSrc, dir), { recursive: true })) {
    const path = `${dir}/${file.replace(/\\/g, "/")}`;
    if (!/\.tsx?$/.test(path) || /\.test\.tsx?$/.test(path)) continue;
    sources[path] = readFileSync(join(reactSrc, path), "utf8").replace(
      /\r\n/g,
      "\n",
    );
  }
}

// Written only when changed, so that watch mode does not rebuild in a loop.
const target = join(utilsDir, "component-sources.json");
const json = JSON.stringify(sources, Object.keys(sources).sort(), 2) + "\n";
if (!existsSync(target) || readFileSync(target, "utf8") !== json) {
  writeFileSync(target, json);
}
