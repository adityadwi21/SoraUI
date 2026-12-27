import { describe, expect, it } from "vitest";
import { loadComponentSource } from "../src/registry/component-source";
import { COMPONENT_DOCS } from "../src/registry/components";

describe("Manual tab source", () => {
  it.each(COMPONENT_DOCS.map((doc) => doc.id))(
    "%s lists every file it needs and no icon package",
    async (id) => {
      const { files, packages } = await loadComponentSource(id);
      const paths = files.map((file) => file.path.replace(/\.tsx?$/, ""));
      for (const { code } of files) {
        for (const [, spec] of code.matchAll(/\bfrom\s+"\.\/([^"]+)"/g)) {
          expect(paths).toContain(spec);
        }
      }
      expect(packages).not.toContain("lucide-react");
    },
  );
});
