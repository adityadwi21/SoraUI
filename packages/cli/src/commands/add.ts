import { Command } from "commander";
import pc from "picocolors";
import { writeFile, mkdir } from "fs/promises";
import { dirname, join, relative } from "path";
import { existsSync } from "fs";
import { getConfig, resolveInProject } from "../utils/config";
import {
  ALL_COMPONENTS,
  ALL_BLOCKS,
  ALL_TEMPLATES,
  ALL_THEMES,
  getThemeCSS,
} from "../utils/registry";
import { getInstallCommand, usesTailwind4 } from "../utils/packages";
import { collectSources } from "../utils/sources";

export interface AddOptions {
  overwrite?: boolean;
  dryRun?: boolean;
}

const KINDS = ["theme", "block", "template"] as const;
type Kind = (typeof KINDS)[number];

const CATALOG: Record<Kind, { id: string }[]> = {
  theme: ALL_THEMES,
  block: ALL_BLOCKS,
  template: ALL_TEMPLATES,
};

/**
 * Adds registry items to the project in `cwd`.
 * Returns false when any requested name does not exist.
 */
export async function runAdd(
  targets: string[],
  options: AddOptions = {},
  cwd: string = process.cwd(),
): Promise<boolean> {
  if (targets.length === 0) {
    console.log(
      pc.yellow(
        "\n  Please specify one or more components, a block, a template, or a theme to add.",
      ),
    );
    console.log(pc.dim("  Examples:"));
    console.log(pc.dim("    npx @soraui/cli add button input card"));
    console.log(pc.dim("    npx @soraui/cli add block login-form"));
    console.log(pc.dim("    npx @soraui/cli add template dashboard-page"));
    console.log(pc.dim("    npx @soraui/cli add theme midnight\n"));
    return true;
  }

  const config = await getConfig(cwd);
  const componentsDir = resolveInProject(cwd, config.componentsPath);

  if (options.dryRun) {
    console.log(
      pc.yellow("\n  Running in --dry-run mode. No files will be modified."),
    );
  }

  const emit = async (path: string, code: string) => {
    const label = relative(cwd, path).replace(/\\/g, "/");
    if (existsSync(path) && !options.overwrite) {
      console.log(
        pc.yellow(
          `  Skipped ${label}: it already exists (use --overwrite to replace it).`,
        ),
      );
      return;
    }
    if (!options.dryRun) {
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, code, "utf8");
    }
    console.log(pc.green("  ✓") + ` Generated ${label}`);
  };

  const first = targets[0]!.toLowerCase();
  const kind = KINDS.find((k) => k === first);
  const names = (kind ? targets.slice(1) : targets).map((t) => t.toLowerCase());
  const available = kind
    ? CATALOG[kind].map((item) => item.id)
    : ALL_COMPONENTS.map((c) => c.name);

  if (names.length === 0) {
    console.log(pc.red(`  Error: Please specify a ${kind} id.`));
    console.log(pc.dim(`  Available: ${available.join(", ")}\n`));
    return false;
  }

  const found = names.filter((name) => available.includes(name));
  const missing = names.filter((name) => !available.includes(name));

  console.log(
    pc.cyan(
      `\n  SoraUI — Adding ${kind ?? "component"}(s): ${names.join(", ")}\n`,
    ),
  );

  // The stylesheet that every item relies on imports these two.
  const required = new Set(["@soraui/core", "@soraui/react"]);

  if (kind === "theme") {
    const tailwind = usesTailwind4(cwd);
    for (const id of found) {
      await emit(
        join(cwd, "styles", `sora-theme-${id}.css`),
        getThemeCSS(id, tailwind),
      );
      console.log(
        pc.dim(
          tailwind
            ? `  Import styles/sora-theme-${id}.css in the CSS file that imports tailwindcss`
            : `  Import this in your app: import './styles/sora-theme-${id}.css';`,
        ),
      );
    }
  } else {
    const { files, packages } = collectSources(kind ?? "component", found, {
      component: componentsDir,
      block: join(cwd, "components/blocks"),
      template: join(cwd, "components/templates"),
    });
    for (const file of files) await emit(file.path, file.code);
    packages.forEach((name) => required.add(name));
  }

  const install = found.length > 0 && getInstallCommand(required, cwd);
  if (install) {
    console.log(pc.yellow("\n  Install the packages this code needs:"));
    console.log(`  ${install}`);
  }

  if (missing.length > 0) {
    console.log(
      pc.red(
        `\n  Error: Not found in registry (${kind ?? "component"}): ${missing.join(", ")}`,
      ),
    );
    console.log(pc.dim(`  Available: ${available.join(", ")}\n`));
    return false;
  }

  console.log(pc.dim("\n  Done!\n"));
  return true;
}

export const addCommand = new Command("add")
  .description(
    "Add components, blocks, templates, or themes to your project from the canonical registry",
  )
  .argument(
    "[target...]",
    'Component names (e.g. button, dialog), or "block <id...>", "template <id...>", "theme <id...>"',
  )
  .option("-o, --overwrite", "Overwrite existing files if present", false)
  .option("-d, --dry-run", "Preview changes without writing to disk", false)
  .action(async (targets: string[], options: AddOptions) => {
    if (!(await runAdd(targets, options))) process.exitCode = 1;
  });
