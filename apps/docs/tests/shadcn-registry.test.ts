import path from "node:path";
import { describe, expect, it } from "vitest";
import registryJson from "../../../registry/registry.json";
import { buildShadcnRegistry } from "../registry/shadcn";
import reactPackage from "../../../packages/react/package.json";

const { index, items } = buildShadcnRegistry();
const item = (name: string) => {
  const found = items.find((entry) => entry.name === name);
  if (!found) throw new Error(`No item "${name}"`);
  return found;
};
const targets = (name: string) => item(name).files.map((f) => f.target);

describe("shadcn registry", () => {
  it("has every component, block, template and theme once", () => {
    const names = items.map(({ name }) => name).sort();
    expect(names).toEqual(
      [
        ...registryJson.components.map(({ name }) => name),
        ...registryJson.blocks.map(({ id }) => id),
        ...registryJson.templates.map(({ id }) => id),
        ...registryJson.themes.map(({ id }) => `theme-${id}`),
      ].sort(),
    );
    expect(new Set(names).size).toBe(names.length);
  });

  it("keeps the files in a folder of their own, away from shadcn's button", () => {
    for (const { files } of items)
      for (const { target } of files)
        expect(target).toMatch(/^@components\/soraui\/.+\.tsx?$/);
    expect(targets("button")).toContain("@components/soraui/button.tsx");
    expect(targets("login-form")).toContain(
      "@components/soraui/blocks/login-form.tsx",
    );
    expect(targets("login-page")).toContain(
      "@components/soraui/templates/login-page.tsx",
    );
  });

  it("keeps the CLI from adding a Tailwind prefix to SoraUI's class names", () => {
    for (const { files } of items)
      for (const { type } of files) expect(type).toBe("registry:file");
  });

  it("ships every file that a file imports", () => {
    for (const { name, files } of items) {
      const paths = files.map(({ target }) => target.replace(/\.tsx?$/, ""));
      for (const { target, content } of files)
        for (const [, spec] of content.matchAll(/from\s+"(\.[^"]+)"/g))
          expect(paths, `${name}: ${target} imports ${spec}`).toContain(
            path.posix.join(path.posix.dirname(target), spec!),
          );
    }
  });

  it("installs the packages the code and its styles need", () => {
    const soraui = `^${reactPackage.version}`;
    expect(item("badge").dependencies).toEqual([
      `@soraui/core@${soraui}`,
      `@soraui/react@${soraui}`,
    ]);
    expect(item("dialog").dependencies).toContain(`@soraui/hooks@${soraui}`);
    expect(item("chart").dependencies).toContain("recharts@>=3.0.0");
    for (const { dependencies } of items)
      expect(dependencies.join()).not.toMatch(/(^|,)react(-dom)?(@|,|$)/);
  });

  it("loads only the styles an item uses, below Tailwind's classes", () => {
    const layer = "layer(components.sora)";
    expect(Object.keys(item("button").css)).toEqual([
      '@import "@soraui/core/theme/presets/sky.css"',
      `@import "@soraui/react/styles/button.css" ${layer}`,
    ]);
    const block = Object.keys(item("login-form").css);
    expect(block).toContain(
      `@import "@soraui/react/styles/checkbox.css" ${layer}`,
    );
    expect(block.join()).not.toContain("calendar");
    expect(Object.keys(item("theme-midnight").css)).toEqual([
      '@import "@soraui/core/theme/presets/midnight.css"',
    ]);
  });

  it("lists the items without their code", () => {
    expect(index.items).toHaveLength(items.length);
    expect(JSON.stringify(index)).not.toContain('"content"');
  });
});
