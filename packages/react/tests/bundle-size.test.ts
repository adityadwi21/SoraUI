import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

describe("Phase 10.5D — Granular Bundle Size & Tree-Shaking Budget Contract", () => {
  const reactDist = path.resolve(__dirname, "../dist");
  const coreDist = path.resolve(__dirname, "../../core/dist");
  const hooksDist = path.resolve(__dirname, "../../hooks/dist");

  it("compiled dist files exist after build", () => {
    const jsFile = path.join(reactDist, "index.js");
    const dtsFile = path.join(reactDist, "index.d.ts");
    const cssFile = fs.existsSync(path.join(reactDist, "styles.css"))
      ? path.join(reactDist, "styles.css")
      : path.join(reactDist, "index.css");

    expect(fs.existsSync(jsFile), "dist/index.js must exist").toBe(true);
    expect(fs.existsSync(dtsFile), "dist/index.d.ts must exist").toBe(true);
    expect(fs.existsSync(cssFile), "dist css must exist").toBe(true);
  });

  it('keeps the "use client" directive that React Server Components need', () => {
    for (const file of [
      path.join(reactDist, "index.js"),
      path.join(reactDist, "index.cjs"),
      path.join(hooksDist, "index.js"),
    ]) {
      expect(fs.readFileSync(file, "utf8")).toMatch(/^["']use client["'];/);
    }
  });

  it("ships no source maps, which would double the install size", () => {
    for (const dist of [reactDist, coreDist, hooksDist]) {
      const files = fs.readdirSync(dist, { recursive: true }) as string[];
      expect(files.filter((file) => file.endsWith(".map"))).toEqual([]);
    }
  });

  it("@soraui/core ESM satisfies budget (< 15 KB)", () => {
    const coreJs = path.join(coreDist, "index.js");
    if (fs.existsSync(coreJs)) {
      const stats = fs.statSync(coreJs);
      const sizeKB = stats.size / 1024;
      expect(sizeKB).toBeLessThan(15);
    }
  });

  it("@soraui/hooks ESM satisfies budget (< 15 KB)", () => {
    const hooksJs = path.join(hooksDist, "index.js");
    if (fs.existsSync(hooksJs)) {
      const stats = fs.statSync(hooksJs);
      const sizeKB = stats.size / 1024;
      expect(sizeKB).toBeLessThan(15);
    }
  });

  it("@soraui/react full ESM satisfies budget (< 200 KB)", () => {
    const jsFile = path.join(reactDist, "index.js");
    const stats = fs.statSync(jsFile);
    const sizeKB = stats.size / 1024;

    // React package containing 74 primitives, 14 blocks, and 4 templates
    expect(sizeKB).toBeLessThan(200);
  });

  it("consolidated css stylesheet satisfies size budget (< 130 KB)", () => {
    const cssFile = fs.existsSync(path.join(reactDist, "styles.css"))
      ? path.join(reactDist, "styles.css")
      : path.join(reactDist, "index.css");
    const stats = fs.statSync(cssFile);
    const sizeKB = stats.size / 1024;

    // Zero-runtime styles for all 74 components, 14 blocks, and 4 templates.
    // Projects that want less import the file of each component they use.
    expect(sizeKB).toBeLessThan(130);
  });

  it("a page with a few components needs little css (< 15 KB)", () => {
    const styles = ["base", "button", "input", "card", "dialog"].map((name) =>
      fs.statSync(path.join(reactDist, `styles/${name}.css`)),
    );
    const sizeKB = styles.reduce((sum, { size }) => sum + size, 0) / 1024;
    expect(sizeKB).toBeLessThan(15);
  });

  it("the script for pages without React stays small (< 5 KB)", () => {
    const { size } = fs.statSync(path.join(reactDist, "html.js"));
    expect(size / 1024).toBeLessThan(5);
  });

  it("the main entry does not load the optional packages", () => {
    for (const file of ["index.js", "index.cjs"]) {
      expect(fs.readFileSync(path.join(reactDist, file), "utf8")).not.toMatch(
        /recharts|react-hook-form|@tanstack/,
      );
    }
  });

  it("tree-shaking verification: Button entry does NOT bundle heavy components", () => {
    const buttonFile = path.join(reactDist, "components/button/button.js");
    if (fs.existsSync(buttonFile)) {
      const content = fs.readFileSync(buttonFile, "utf8");
      expect(content).not.toContain("sora-calendar");
      expect(content).not.toContain("sora-data-table");
      expect(content).not.toContain("sora-command-palette");
      expect(content).not.toContain("sora-date-picker");
      expect(content).not.toContain("LoginPageTemplate");
    }
  });
});
