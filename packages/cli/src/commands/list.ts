import { Command } from "commander";
import pc from "picocolors";
import { ALL_COMPONENTS } from "../utils/registry";

export const listCommand = new Command("list")
  .description("List all components available in the SoraUI registry")
  .option("-l, --level <level>", "Filter by level (1, 2 or 3)")
  .action((options) => {
    console.log(pc.cyan("\n  SoraUI Registry — Available Components"));

    let items = ALL_COMPONENTS;
    if (options.level) {
      const targetLevel = Number(options.level);
      items = items.filter((c) => c.level === targetLevel);
    }

    const levels = [
      { level: 1, title: "Zero/Minimal Runtime", color: pc.green },
      {
        level: 2,
        title: "Interactive (Keyboard Accessible & ARIA)",
        color: pc.cyan,
      },
      { level: 3, title: "Advanced", color: pc.magenta },
    ];
    for (const { level, title, color } of levels) {
      const group = items.filter((c) => c.level === level);
      if (group.length === 0) continue;
      console.log(pc.bold(`\n  Level ${level} — ${title}:`));
      group.forEach((c) => {
        console.log(
          `    ${color("•")} ${pc.bold(c.name.padEnd(14))} ${pc.dim(c.description)}`,
        );
      });
    }

    console.log(pc.dim(`\n  Total: ${items.length} component(s)`));
    console.log(pc.dim("  Install with: npx @soraui/cli add <name>\n"));
  });
