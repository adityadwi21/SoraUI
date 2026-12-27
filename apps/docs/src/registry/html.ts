/**
 * The examples as HTML and Blade.
 *
 * html/<component>/<example>.html is written from the React example by
 * `pnpm generate:html`. Blade shows the same HTML, unless there is a
 * <example>.blade.php file next to the React example.
 */
export type Language = "react" | "html" | "blade";

const htmlFiles = import.meta.glob<string>("./html/*/*.html", {
  query: "?raw",
  import: "default",
});
const blade = import.meta.glob<string>("./examples/*/*.blade.php", {
  query: "?raw",
  import: "default",
});

/** Laravel rejects a form without its token. The rest of HTML is valid Blade. */
export const toBlade = (html: string) =>
  html.replace(
    /^( *)<form(?![^>]*method=)([^>]*)>/gm,
    '$1<form method="POST"$2>\n$1  @csrf',
  );

type HtmlExample = Record<"html" | "blade", () => Promise<string>>;

const examples: Record<string, HtmlExample> = Object.fromEntries(
  Object.entries(htmlFiles).map(([path, html]) => {
    const file = path.slice("./html/".length, -".html".length);
    const written = blade[`./examples/${file}.blade.php`];
    return [
      file,
      { html, blade: written ?? (async () => toBlade(await html())) },
    ];
  }),
);

/** The example without React, or undefined when it needs React. */
export const getHtmlExample = (
  component: string,
  example: string,
): HtmlExample | undefined => examples[`${component}/${example}`];

export const HTML_FILES = {
  html: Object.keys(htmlFiles),
  blade: Object.keys(blade),
};
