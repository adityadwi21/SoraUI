/**
 * content/components holds the component pages as Markdown, written from the
 * same registry as the site. Run `pnpm generate:content` after changing it.
 */
import { describe, expect, it } from "vitest";
import { componentMarkdown } from "../src/registry/component-markdown";
import { COMPONENT_DOCS } from "../src/registry/components";

describe("Markdown pages", () => {
  it.each(COMPONENT_DOCS.map((doc) => [doc.id, doc] as const))(
    "%s matches the registry",
    async (id, doc) => {
      const frontMatter = `---\ntitle: ${JSON.stringify(doc.name)}\ndescription: ${JSON.stringify(doc.description)}\n---\n\n`;
      await expect(frontMatter + componentMarkdown(doc)).toMatchFileSnapshot(
        `../content/components/${id}.mdx`,
      );
    },
  );
});
