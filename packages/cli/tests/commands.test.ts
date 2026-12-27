import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { existsSync } from "fs";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import { dirname, join } from "path";
import { runAdd } from "../src/commands/add";
import { runInit } from "../src/commands/init";
import { getConfig } from "../src/utils/config";
import {
  ALL_BLOCKS,
  ALL_COMPONENTS,
  ALL_TEMPLATES,
} from "../src/utils/registry";
import { VERSION } from "../src/utils/version";

describe("CLI commands", () => {
  let cwd: string;
  let log: ReturnType<typeof vi.spyOn>;
  const has = (p: string) => existsSync(join(cwd, p));

  beforeEach(async () => {
    cwd = await mkdtemp(join(tmpdir(), "soraui-cli-"));
    log = vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    await rm(cwd, { recursive: true, force: true });
  });

  it("add block installs every block that was named", async () => {
    expect(await runAdd(["block", "login-form", "metric-grid"], {}, cwd)).toBe(
      true,
    );
    expect(has("components/blocks/login-form.tsx")).toBe(true);
    expect(has("components/blocks/metric-grid.tsx")).toBe(true);
    expect(has("components/ui/button.tsx")).toBe(true);
  });

  it("add block does not replace an edited block without --overwrite", async () => {
    const file = join(cwd, "components/blocks/login-form.tsx");
    await mkdir(join(cwd, "components/blocks"), { recursive: true });
    await writeFile(file, "// MINE");
    await runAdd(["block", "login-form"], {}, cwd);
    expect(await readFile(file, "utf8")).toBe("// MINE");
    await runAdd(["block", "login-form"], { overwrite: true }, cwd);
    expect(await readFile(file, "utf8")).toContain("LoginForm");
  });

  it("add template installs the template with its blocks and components", async () => {
    expect(await runAdd(["template", "dashboard-page"], {}, cwd)).toBe(true);
    const code = await readFile(
      join(cwd, "components/templates/dashboard-page.tsx"),
      "utf8",
    );
    expect(code).toContain("export function DashboardPage");
    expect(code).toContain('from "../blocks/dashboard-shell"');
    expect(has("components/blocks/dashboard-shell.tsx")).toBe(true);
    expect(has("components/ui/avatar.tsx")).toBe(true);
  });

  it("add writes the real component source, not a placeholder", async () => {
    expect(await runAdd(["button"], {}, cwd)).toBe(true);
    const code = await readFile(join(cwd, "components/ui/button.tsx"), "utf8");
    expect(code.startsWith('"use client";')).toBe(true);
    expect(code).toContain("<button");
    expect(code).toContain('"sora-button--" + variant');
    expect(has("components/ui/button.types.ts")).toBe(true);
  });

  it("add installs the components that a component is built on", async () => {
    await runAdd(["date-picker"], {}, cwd);
    expect(has("components/ui/calendar.tsx")).toBe(true);
    expect(has("components/ui/popover.tsx")).toBe(true);
    expect(has("components/ui/utils/as-child.ts")).toBe(true);
  });

  it("add copies the icons with their licence instead of needing lucide-react", async () => {
    await runAdd(["checkbox"], {}, cwd);
    const icons = await readFile(
      join(cwd, "components/ui/utils/icons.tsx"),
      "utf8",
    );
    expect(icons).toContain("Lucide Icons and Contributors");
    expect(icons).toContain("Cole Bemis");
    expect(
      await readFile(join(cwd, "components/ui/checkbox.tsx"), "utf8"),
    ).toContain('from "./utils/icons"');
  });

  it("add keeps an edited component, and replaces it with --overwrite", async () => {
    const file = join(cwd, "components/ui/button.tsx");
    await mkdir(join(cwd, "components/ui"), { recursive: true });
    await writeFile(file, "// MINE");
    await runAdd(["button"], {}, cwd);
    expect(await readFile(file, "utf8")).toBe("// MINE");
    await runAdd(["button"], { overwrite: true }, cwd);
    expect(await readFile(file, "utf8")).toContain("<button");
  });

  it.each(["components/ui", "src/ui", "."])(
    "every registry item is installed with working imports in %s",
    async (componentsPath) => {
      await writeFile(
        join(cwd, "soraui.config.json"),
        JSON.stringify({ componentsPath }),
      );
      const ids = (items: { id: string }[]) => items.map((item) => item.id);
      expect(
        await runAdd(
          ALL_COMPONENTS.map((c) => c.name),
          {},
          cwd,
        ),
      ).toBe(true);
      expect(await runAdd(["block", ...ids(ALL_BLOCKS)], {}, cwd)).toBe(true);
      expect(await runAdd(["template", ...ids(ALL_TEMPLATES)], {}, cwd)).toBe(
        true,
      );

      const files = (await readdir(cwd, { recursive: true })).filter((f) =>
        /\.tsx?$/.test(f),
      );
      expect(files.length).toBeGreaterThan(100);
      const packages = new Set<string>();
      for (const file of files) {
        const code = await readFile(join(cwd, file), "utf8");
        for (const [, spec] of code.matchAll(/from "([^"]+)"/g)) {
          if (!spec!.startsWith(".")) {
            packages.add(spec!);
            continue;
          }
          const target = join(cwd, dirname(file), spec!);
          expect(
            existsSync(`${target}.tsx`) || existsSync(`${target}.ts`),
            `${file} imports ${spec}`,
          ).toBe(true);
        }
      }
      expect([...packages].sort()).toEqual([
        "@soraui/hooks",
        "@soraui/react",
        "@tanstack/react-table",
        "react",
        "react-hook-form",
        "recharts",
      ]);
    },
  );

  it("add names the npm packages that are missing or too old", async () => {
    const install = async (name: string, version: string) => {
      const dir = join(cwd, "node_modules", name);
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, "package.json"), JSON.stringify({ version }));
    };
    const output = () => log.mock.calls.flat().join("\n");

    await writeFile(join(cwd, "pnpm-lock.yaml"), "");
    await install("@soraui/core", VERSION);
    await install("@soraui/react", "0.0.9");
    await runAdd(["combobox"], {}, cwd);
    expect(output()).toContain(
      "pnpm add @soraui/hooks@latest @soraui/react@latest",
    );

    log.mockClear();
    await install("@soraui/react", VERSION);
    await install("@soraui/hooks", VERSION);
    await install("react", "19.0.0");
    await runAdd(["combobox"], { overwrite: true }, cwd);
    expect(output()).not.toContain("pnpm add");
  });

  it("reports failure for unknown names and writes nothing on --dry-run", async () => {
    expect(await runAdd(["nope"], {}, cwd)).toBe(false);
    expect(await runAdd(["block", "nope"], {}, cwd)).toBe(false);
    expect(await runAdd(["theme", "nope"], {}, cwd)).toBe(false);
    expect(
      await runAdd(["template", "login-page"], { dryRun: true }, cwd),
    ).toBe(true);
    expect(has("components")).toBe(false);
  });

  it("init rejects unknown themes instead of writing a broken stylesheet", async () => {
    expect(await runInit({ theme: "../../evil" }, cwd)).toBe(false);
    expect(has("soraui.config.json")).toBe(false);
    expect(await runInit({ theme: "midnight" }, cwd)).toBe(true);
    expect(
      await readFile(join(cwd, "styles/sora-theme.css"), "utf8"),
    ).toContain("presets/midnight.css");
  });

  it.each([
    ["^4.1.0", "@soraui/react/tailwind.css"],
    ["^3.4.0", "@soraui/react/styles"],
    [undefined, "@soraui/react/styles"],
  ])("with tailwindcss %s the theme file imports %s", async (range, path) => {
    await writeFile(
      join(cwd, "package.json"),
      JSON.stringify({ devDependencies: { tailwindcss: range } }),
    );
    await runInit({}, cwd);
    await runAdd(["theme", "aurora"], {}, cwd);
    for (const file of ["sora-theme.css", "sora-theme-aurora.css"]) {
      expect(await readFile(join(cwd, "styles", file), "utf8")).toContain(
        `@import '${path}';`,
      );
    }
  });

  it("an installed @soraui/react without tailwind.css keeps the plain styles", async () => {
    const dir = join(cwd, "node_modules/@soraui/react");
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "package.json"), '{"version":"0.0.9"}');
    await writeFile(
      join(cwd, "package.json"),
      '{"dependencies":{"tailwindcss":"4.1.0"}}',
    );
    await runInit({}, cwd);
    expect(
      await readFile(join(cwd, "styles/sora-theme.css"), "utf8"),
    ).toContain("@soraui/react/styles");
  });

  it("refuses output directories outside the project", async () => {
    expect(await runInit({ path: "../outside" }, cwd)).toBe(false);
    await writeFile(
      join(cwd, "soraui.config.json"),
      JSON.stringify({ componentsPath: "../outside" }),
    );
    await expect(runAdd(["button"], {}, cwd)).rejects.toThrow(/outside/);
  });

  it("surfaces an invalid config file instead of silently using defaults", async () => {
    await writeFile(join(cwd, "soraui.config.json"), "{ nope");
    await expect(getConfig(cwd)).rejects.toThrow(/soraui\.config\.json/);
    expect(log).toBeDefined();
  });
});
