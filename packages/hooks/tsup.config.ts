/// <reference types="node" />
import { defineConfig } from "tsup";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Rollup's tree-shaking pass strips module directives, so the banner option has
// no effect; without the directive React Server Components cannot import this.
async function addUseClient(dir: string) {
  for (const file of await readdir(dir, { recursive: true })) {
    if (!/\.c?js$/.test(file)) continue;
    const path = join(dir, file);
    await writeFile(path, `"use client";${await readFile(path, "utf8")}`);
  }
}

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  sourcemap: false,
  treeshake: true,
  splitting: true,
  external: ["react", "react-dom"],
  minify: false,
  async onSuccess() {
    await addUseClient(join(__dirname, "dist"));
  },
});
