// @vitest-environment jsdom
/**
 * registry/html holds the examples as HTML, written from the React examples.
 * Run `pnpm generate:html` after changing one.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { COMPONENT_DOCS } from "../src/registry/components";
import { HTML_FILES, toBlade } from "../src/registry/html";
import { reactToHtml } from "./react-to-html";

/** Components that are only markup and styles, or have a native equivalent. */
const COMPONENTS = [
  "accordion",
  "alert-dialog",
  "alert",
  "aspect-ratio",
  "avatar",
  "badge",
  "breadcrumb",
  "bubble",
  "button",
  "button-group",
  "card",
  "checkbox",
  "code-block",
  "collapsible",
  "dialog",
  "drawer",
  "dropdown",
  "empty",
  "field",
  "input",
  "input-group",
  "item",
  "kbd",
  "label",
  "marker",
  "message",
  "native-select",
  "pagination",
  "popover",
  "progress",
  "radio-group",
  "scroll-area",
  "separator",
  "sheet",
  "skeleton",
  "slider",
  "spinner",
  "statistic",
  "stepper",
  "switch",
  "table",
  "tabs",
  "textarea",
  "timeline",
  "typography",
];

const EXAMPLES = COMPONENT_DOCS.filter((doc) =>
  COMPONENTS.includes(doc.id),
).flatMap((doc) =>
  doc.examples.map((example) => ({
    ...example,
    file: `${doc.id}/${example.id}`,
    component: doc.id,
  })),
);

/** What an attribute of this kind points to has to be in the same example. */
const REFERENCES = [
  "for",
  "aria-controls",
  "aria-labelledby",
  "aria-describedby",
  "commandfor",
  "popovertarget",
  "form",
];

beforeAll(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
});

describe("HTML examples", () => {
  const written: string[] = [];

  it.each(EXAMPLES)("$file matches React", async (example) => {
    const { file, component, id, code, render } = example;
    const html = await reactToHtml(render, code, `${component}-${id}`);
    if (!html) return;
    written.push(`./html/${file}.html`);
    await expect(html).toMatchFileSnapshot(`../src/registry/html/${file}.html`);

    const root = document.createElement("div");
    root.innerHTML = html;
    const ids = [...root.querySelectorAll("[id]")].map((el) => el.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const name of REFERENCES)
      for (const el of root.querySelectorAll(`[${name}]`))
        for (const ref of el.getAttribute(name)!.split(" "))
          expect(ids).toContain(ref);
  });

  it("has no file without an example", () => {
    // Files that the run above added show up in the next one
    for (const file of HTML_FILES.html) expect(written).toContain(file);
    for (const file of HTML_FILES.blade)
      expect(HTML_FILES.html).toContain(
        file.replace("/examples/", "/html/").replace(".blade.php", ".html"),
      );
  });
});

describe("toBlade", () => {
  it("adds the token to forms", () => {
    expect(toBlade('<form id="a">\n</form>')).toBe(
      '<form method="POST" id="a">\n  @csrf\n</form>',
    );
  });

  it("leaves forms alone that say how they are sent", () => {
    const html = '<form method="dialog">\n</form>';
    expect(toBlade(html)).toBe(html);
  });
});
