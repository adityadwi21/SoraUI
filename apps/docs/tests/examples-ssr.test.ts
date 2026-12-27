import { createElement, type ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { expect, it } from "vitest";

const EXAMPLES = import.meta.glob<ComponentType>(
  "../src/registry/examples/*/*.tsx",
  { eager: true, import: "default" },
);

// Next.js, Astro and Remix render the components without a window.
it.each(Object.entries(EXAMPLES))("%s renders on a server", (_, Example) => {
  expect(typeof window).toBe("undefined");
  expect(() => renderToString(createElement(Example))).not.toThrow();
});
