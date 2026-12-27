import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import packageJson from "../package.json";

const read = (file: string) =>
  fs.readFileSync(path.resolve(__dirname, file), "utf8");

describe("Tailwind support", () => {
  // A normal declaration in a low cascade layer loses to Tailwind's utilities,
  // but an `!important` one in that layer beats them.
  it("the styles use !important only where it has to win", () => {
    const css = fs
      .readdirSync(path.resolve(__dirname, "../src"), {
        recursive: true,
        encoding: "utf8",
      })
      .filter((file) => /(?<!\.module)\.css$/.test(file))
      .map((file) => read(`../src/${file}`))
      .join("\n")
      // Users who ask for less motion get it, whatever classes are set
      .replace(
        /@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\n\}\n\}/g,
        "",
      )
      // Overrides the inline `display: none` in copies of DashboardShell
      .replace(/\.sora-mobile-menu-toggle \{[^}]*\}/g, "");
    expect(css.match(/[^\n]*!important[^\n]*/g)).toBeNull();
  });

  it("tailwind.css offers every color of the theme as a class", () => {
    const preset = read("../../core/src/theme/presets/sky.css");
    const colors = new Set(
      [...preset.matchAll(/--ui-([a-z-]+):/g)]
        .map((match) => match[1])
        .filter((name) => !name!.includes("radius")),
    );
    const css = read("../src/tailwind.css");
    expect(colors.size).toBeGreaterThan(20);
    for (const name of colors) {
      expect(css).toContain(`--color-${name}: var(--ui-${name});`);
    }
  });

  it("the package ships tailwind.css next to the stylesheet it imports", () => {
    expect(packageJson.exports["./tailwind.css"]).toBe("./dist/tailwind.css");
    expect(read("../dist/tailwind.css")).toContain('@import "./styles.css"');
    // Without Tailwind nothing changes: no layers in the plain stylesheet
    expect(read("../dist/styles.css")).not.toContain("@layer");
  });
});
