import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const src = join(__dirname, "../src");
const dist = join(__dirname, "../dist/styles");
const components = readdirSync(join(src, "components"));
const read = (name: string) => readFileSync(join(dist, `${name}.css`), "utf8");
const imports = (css: string) =>
  [...css.matchAll(/@import ?"\.\/([\w-]+)\.css"/g)].map(([, name]) => name!);

/** A file together with everything it imports. */
function resolve(name: string, seen = new Set<string>()): string {
  if (seen.has(name)) return "";
  seen.add(name);
  const css = read(name);
  return (
    imports(css)
      .map((other) => resolve(other, seen))
      .join("") + css
  );
}

describe("styles per component", () => {
  it("lists every component style in all.css", () => {
    const all = readFileSync(join(src, "all.css"), "utf8");
    for (const name of components)
      if (existsSync(join(src, "components", name, `${name}.css`)))
        expect(all).toContain(`./components/${name}/${name}.css`);
  });

  it.each(components)("%s.css has the animations it uses", (name) => {
    const css = resolve(name);
    for (const [, value] of css.matchAll(/animation(?:-name)?:([^;}]+)/g))
      for (const [frames] of value!.matchAll(/\bsora[\w-]+/g))
        expect(css).toContain(`@keyframes ${frames}`);
  });

  it("has the same class names as the full stylesheet", () => {
    const classes = (css: string) =>
      new Set(css.match(/\.sora-[\w-]+/g)?.filter((c) => !c.endsWith(".css")));
    const full = classes(readFileSync(join(dist, "../styles.css"), "utf8"));
    const split = classes(["base", ...components].map(read).join(""));
    expect([...full].filter((c) => !split.has(c))).toEqual([]);
  });

  it("keeps small components small", () => {
    // The budget of the full file does not matter to an app that loads these
    for (const name of ["button", "input", "card", "tabs", "switch"])
      expect(resolve(name).length, name).toBeLessThan(5 * 1024);
  });
});
