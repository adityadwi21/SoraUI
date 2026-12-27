import type { GuideDoc } from "./types";

export const GUIDE_DOCS: GuideDoc[] = [
  {
    id: "introduction",
    title: "Introduction",
    category: "Getting Started",
    description: "What SoraUI is and the two ways to use it.",
  },
  {
    id: "installation",
    title: "Installation",
    category: "Getting Started",
    description:
      "How to install and configure SoraUI via CLI and framework setups.",
  },
  {
    id: "theming",
    title: "Theming",
    category: "Theming",
    description:
      "CSS variables, ThemeProvider, ThemeScope and the nine presets.",
  },
  {
    id: "html",
    title: "HTML and Blade",
    category: "Getting Started",
    description:
      "Use SoraUI without React, in Laravel, PHP, Django, Go, Vue or plain HTML.",
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    category: "Theming",
    description: "Restyle components with Tailwind classes. Optional.",
  },
  {
    id: "cli-reference",
    title: "CLI",
    category: "Getting Started",
    description: "The init, add, list and search commands.",
  },
  {
    id: "migration",
    title: "Migration Guide",
    category: "Getting Started",
    description: "Move from Tailwind CSS, Radix UI or shadcn/ui.",
  },
  {
    id: "skills",
    title: "Skills",
    category: "Getting Started",
    description: "Teach a coding assistant how to use SoraUI.",
  },
  {
    id: "mcp-guide",
    title: "MCP Server",
    category: "Getting Started",
    description:
      "Connect Cursor, Claude Desktop, and Gemini CLI to SoraUI via Model Context Protocol.",
  },
  {
    id: "changelog",
    title: "Changelog",
    category: "Getting Started",
    hasDotBadge: true,
    description: "What changed in each release.",
  },
];
