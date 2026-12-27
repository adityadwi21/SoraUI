import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { UnreleasedNotes } from "../src/components/unreleased-notes";
import { ChangelogPage } from "../src/pages/guides/changelog-page";
import { UNRELEASED } from "../src/registry/unreleased";

const render = (sections: typeof UNRELEASED) =>
  renderToStaticMarkup(createElement(UnreleasedNotes, { sections }));

describe("Changelog page", () => {
  it("shows unreleased notes with code, bold text and links", () => {
    const html = render([
      {
        section: "Added",
        notes: ["**New:** `Kbd<T>`, see [the docs](https://example.com)."],
      },
    ]);
    expect(html).toContain("Not released yet");
    expect(html).toContain("<h3>Added</h3>");
    expect(html).toContain(
      '<li><strong>New:</strong> <code>Kbd&lt;T&gt;</code>, see <a href="https://example.com">the docs</a>.</li>',
    );
  });

  it("leaves the section out when everything is released", () => {
    expect(render([])).toBe("");
  });

  it("has every unreleased note of the repository", () => {
    const html = renderToStaticMarkup(createElement(ChangelogPage));
    const count = UNRELEASED.flatMap(({ notes }) => notes).length;
    const section = html.split('id="unreleased"')[1]?.split("</section>")[0];
    expect(section?.match(/<li>/g)?.length ?? 0).toBe(count);
  });
});
