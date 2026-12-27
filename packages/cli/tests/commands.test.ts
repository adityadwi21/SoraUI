import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { existsSync } from "fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import { join } from "path";
import { runAdd } from "../src/commands/add";
import { runInit } from "../src/commands/init";
import { getConfig } from "../src/utils/config";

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
    expect(code).toContain("from '../blocks/dashboard-shell'");
    expect(has("components/blocks/dashboard-shell.tsx")).toBe(true);
    expect(has("components/ui/avatar.tsx")).toBe(true);
  });

  it("reports failure for unknown names and writes nothing on --dry-run", async () => {
    expect(await runAdd(["nope"], {}, cwd)).toBe(false);
    expect(await runAdd(["block", "nope"], {}, cwd)).toBe(false);
    expect(await runAdd(["theme", "nope"], {}, cwd)).toBe(false);
    expect(await runAdd(["template", "login-page"], { dryRun: true }, cwd)).toBe(
      true,
    );
    expect(has("components")).toBe(false);
  });

  it("init rejects unknown themes instead of writing a broken stylesheet", async () => {
    expect(await runInit({ theme: "../../evil" }, cwd)).toBe(false);
    expect(has("soraui.config.json")).toBe(false);
    expect(await runInit({ theme: "midnight" }, cwd)).toBe(true);
    expect(await readFile(join(cwd, "styles/sora-theme.css"), "utf8")).toContain(
      "presets/midnight.css",
    );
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
