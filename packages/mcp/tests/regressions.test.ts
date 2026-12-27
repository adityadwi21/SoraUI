import { afterEach, describe, expect, it } from "vitest";
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { handleInspectComponent, handleInspectBlock } from "../src/index";
import { isServerEntry } from "../src/utils/entry";
import { VERSION } from "../src/utils/version";
import pkg from "../package.json";

describe("server entry detection", () => {
  let dir: string | undefined;
  afterEach(() => dir && rmSync(dir, { recursive: true, force: true }));

  it("recognises the soraui-mcp symlink that npm creates in node_modules/.bin", () => {
    dir = mkdtempSync(join(tmpdir(), "soraui-mcp-"));
    const real = join(dir, "server.js");
    const link = join(dir, "soraui-mcp");
    writeFileSync(real, "");
    symlinkSync(real, link);
    expect(isServerEntry(link)).toBe(true);
    expect(isServerEntry(real)).toBe(true);
  });

  it("does not auto-run when imported from another program", () => {
    expect(isServerEntry(undefined)).toBe(false);
    expect(isServerEntry("/usr/lib/node_modules/vitest/vitest.mjs")).toBe(
      false,
    );
  });
});

describe("inspection output", () => {
  it("uses real export names for multi-word components", () => {
    expect(handleInspectComponent({ name: "data-table" }).installation.npm).toBe(
      "import { DataTable } from '@soraui/react';",
    );
    expect(handleInspectComponent({ name: "input-otp" }).installation.npm).toBe(
      "import { InputOTP } from '@soraui/react';",
    );
    expect(
      handleInspectBlock({ id: "multi-step-wizard" }).installation.npm,
    ).toBe("import { MultiStepWizard } from '@soraui/react';");
  });

  it("points at the published CLI package, not the unregistered `soraui` name", () => {
    expect(handleInspectComponent({ name: "button" }).installation.cli).toBe(
      "npx @soraui/cli add button",
    );
  });

  it("reports the package version", () => {
    expect(VERSION).toBe(pkg.version);
  });
});
