import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtemp, rm } from "fs/promises";
import { join } from "path";
import { tmpdir } from "os";
import { getConfig, writeConfig, DEFAULT_CONFIG } from "../src/utils/config";
import {
  ALL_COMPONENTS,
  ALL_BLOCKS,
  ALL_TEMPLATES,
  ALL_THEMES,
  getThemeCSS,
} from "../src/utils/registry";

describe("CLI Config Management", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await mkdtemp(join(tmpdir(), "soraui-test-config-"));
  });

  afterEach(async () => {
    await rm(tempDir, { recursive: true, force: true });
  });

  it("returns default config when soraui.config.json is absent", async () => {
    const config = await getConfig(tempDir);
    expect(config.theme).toBe("sky");
    expect(config.componentsPath).toBe("components/ui");
    expect(config.typescript).toBe(true);
  });

  it("writes and reads custom configuration accurately", async () => {
    const customConfig = {
      ...DEFAULT_CONFIG,
      theme: "midnight",
      componentsPath: "src/ui",
      typescript: true,
    };
    await writeConfig(customConfig, tempDir);

    const retrieved = await getConfig(tempDir);
    expect(retrieved.theme).toBe("midnight");
    expect(retrieved.componentsPath).toBe("src/ui");
  });
});

describe("CLI Registry & Dependency Resolution", () => {
  it("contains registered components, blocks, templates, and themes", () => {
    expect(ALL_COMPONENTS.length).toBe(47);
    expect(ALL_BLOCKS.length).toBe(14);
    expect(ALL_TEMPLATES.length).toBe(4);
    expect(ALL_THEMES.length).toBe(9);
  });

  it("contains complete metadata for all 47 components", () => {
    const names = ALL_COMPONENTS.map((c) => c.name);
    expect(names).toHaveLength(47);
    expect(names).toContain("button");
    expect(names).toContain("dialog");
    expect(names).toContain("data-table");
    expect(names).toContain("tree-view");
  });

  it("generates theme code", () => {
    expect(getThemeCSS("midnight")).toContain(
      "@import '@soraui/core/theme/presets/midnight.css';",
    );
  });
});
