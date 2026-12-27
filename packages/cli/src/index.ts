/**
 * SoraUI CLI — Entry Point
 *
 * Usage:
 *   npx @soraui/cli init
 *   npx @soraui/cli add button
 *   npx @soraui/cli list
 *   npx @soraui/cli search table
 */
import { Command } from "commander";
import { initCommand } from "./commands/init";
import { addCommand } from "./commands/add";
import { listCommand } from "./commands/list";
import { searchCommand } from "./commands/search";
import { VERSION } from "./utils/version";

const program = new Command();

program
  .name("soraui")
  .description("SoraUI CLI — Add accessible UI components to your project")
  .version(VERSION);

program.addCommand(initCommand);
program.addCommand(addCommand);
program.addCommand(listCommand);
program.addCommand(searchCommand);

program.parseAsync(process.argv).catch((error: Error) => {
  console.error(`\n  Error: ${error.message}\n`);
  process.exit(1);
});
