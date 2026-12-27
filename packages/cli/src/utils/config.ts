import { readFile, writeFile } from "fs/promises";
import { existsSync } from "fs";
import { isAbsolute, join, relative, resolve } from "path";
import { VERSION } from "./version";

export interface SoraConfig {
  $schema?: string;
  theme: string;
  componentsPath: string;
  hooksPath: string;
  typescript: boolean;
  stylesPath: string;
  version: string;
}

export const DEFAULT_CONFIG: SoraConfig = {
  $schema: "https://soraui.dev/schema.json",
  theme: "sky",
  componentsPath: "components/ui",
  hooksPath: "hooks",
  typescript: true,
  stylesPath: "styles/globals.css",
  version: VERSION,
};

export async function getConfig(
  cwd: string = process.cwd(),
): Promise<SoraConfig> {
  const configPath = join(cwd, "soraui.config.json");
  if (!existsSync(configPath)) {
    return DEFAULT_CONFIG;
  }
  try {
    const content = await readFile(configPath, "utf8");
    return { ...DEFAULT_CONFIG, ...JSON.parse(content) };
  } catch (error) {
    throw new Error(
      `Could not read soraui.config.json: ${(error as Error).message}`,
      { cause: error },
    );
  }
}

/** Resolves a configured directory and refuses one outside the project. */
export function resolveInProject(cwd: string, dir: string): string {
  const target = resolve(cwd, dir);
  const rel = relative(cwd, target);
  if (rel === ".." || /^\.\.[\\/]/.test(rel) || isAbsolute(rel)) {
    throw new Error(`Path "${dir}" is outside the project directory.`);
  }
  return target;
}

export async function writeConfig(
  config: SoraConfig,
  cwd: string = process.cwd(),
): Promise<void> {
  const configPath = join(cwd, "soraui.config.json");
  await writeFile(configPath, JSON.stringify(config, null, 2), "utf8");
}
