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
  resolveDependencies,
  getComponentCode,
  getBlockCode,
  getTemplateCode,
  getThemeCSS,
} from "../utils/registry";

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
      pc.yellow("\n  🔍 Running in --dry-run mode. No files will be modified."),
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

  const emitComponents = async (names: Iterable<string>) => {
    for (const name of names) {
      await emit(join(componentsDir, `${name}.tsx`), getComponentCode(name));
    }
  };

  const emitBlocks = async (ids: Iterable<string>) => {
    for (const id of ids) {
      await emit(join(cwd, "components/blocks", `${id}.tsx`), getBlockCode(id));
    }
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

  if (kind === "theme") {
    for (const id of found) {
      await emit(join(cwd, "styles", `sora-theme-${id}.css`), getThemeCSS(id));
      console.log(
        pc.dim(
          `  Import this in your app: import './styles/sora-theme-${id}.css';`,
        ),
      );
    }
  } else if (kind === "block") {
    await emitBlocks(found);
    await emitComponents(
      new Set(found.flatMap((id) => resolveDependencies(id, "block"))),
    );
  } else if (kind === "template") {
    for (const id of found) {
      await emit(
        join(cwd, "components/templates", `${id}.tsx`),
        getTemplateCode(id),
      );
    }
    await emitBlocks(
      new Set(
        ALL_TEMPLATES.filter((t) => found.includes(t.id)).flatMap(
          (t) => t.blocks,
        ),
      ),
    );
    await emitComponents(
      new Set(found.flatMap((id) => resolveDependencies(id, "template"))),
    );
  } else {
    await emitComponents(found);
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
