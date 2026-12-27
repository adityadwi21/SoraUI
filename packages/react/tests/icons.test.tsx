import { readdirSync, readFileSync } from "fs";
import { join, resolve } from "path";
import { renderToStaticMarkup } from "react-dom/server";
import * as Lucide from "lucide-react";
import { describe, expect, it } from "vitest";
import * as icons from "../src/utils/icons";
import manifest from "../package.json";

const srcDir = resolve(__dirname, "../src");

describe("built-in icons", () => {
  it.each(Object.entries(icons))("%s renders like Lucide", (name, Icon) => {
    const Original = Lucide[name as keyof typeof icons];
    const variants = [
      {},
      { size: 14, "aria-hidden": true },
      { size: 12, strokeWidth: 3, className: "sora-checkbox__icon" },
      { size: 14, style: { flexShrink: 0 } },
    ];
    for (const props of variants) {
      expect(renderToStaticMarkup(<Icon {...props} />)).toBe(
        // Lucide names an icon with a digit twice; one class is enough.
        renderToStaticMarkup(<Original {...props} />).replace(
          "lucide-settings2 ",
          "",
        ),
      );
    }
  });

  it("the source imports only packages that are installed with @soraui/react", () => {
    const allowed = Object.keys({
      ...manifest.dependencies,
      ...manifest.peerDependencies,
    });
    const undeclared: string[] = [];
    for (const file of readdirSync(srcDir, { recursive: true }) as string[]) {
      if (!/\.tsx?$/.test(file) || /\.test\.tsx?$/.test(file)) continue;
      const code = readFileSync(join(srcDir, file), "utf8");
      for (const [, spec] of code.matchAll(/\bfrom\s+"([^."][^"]*)"/g)) {
        const name = spec!.split("/", spec!.startsWith("@") ? 2 : 1).join("/");
        if (!allowed.includes(name)) undeclared.push(`${file}: ${name}`);
      }
    }
    expect(undeclared).toEqual([]);
    expect(allowed).not.toContain("lucide-react");
  });
});
