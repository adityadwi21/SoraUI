import { realpathSync } from "fs";
import { basename } from "path";

/**
 * True when `argv1` is this server's own entry file.
 * npm and npx start the bin through a `node_modules/.bin/soraui-mcp` symlink,
 * so the link has to be resolved before the file name is compared.
 */
export function isServerEntry(argv1: string | undefined): boolean {
  if (!argv1) return false;
  let entry = argv1;
  try {
    entry = realpathSync(argv1);
  } catch {
    // Not on disk: compare the path as given
  }
  return ["server.js", "server.ts"].includes(basename(entry));
}
