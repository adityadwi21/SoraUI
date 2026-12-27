# SoraUI

React components styled with CSS variables. Install them as a package, or copy their source into your project with the CLI and change anything. An MCP server lets coding assistants look up components, props and tokens.

---

## Features

- **47 components** with keyboard navigation, focus handling and ARIA attributes.
- **14 blocks and 4 page templates** for sign-in, dashboards, settings and marketing pages.
- **9 themes**, each in light and dark. `<ThemeScope>` sets a theme for one part of a page.
- **CSS variables** for every color, radius and type size. The styles are one static CSS file.
- **Server rendering** in Next.js, Vite, Laravel Inertia, React Router and Astro.
- **An MCP server** (`@soraui/mcp`) with 11 tools for Claude Desktop, Cursor, Gemini and Copilot.

---

| Theme | Starts in | Colors |
| --- | --- | --- |
| **Sky** | Light | Clear blue on white. The default theme. |
| **Cloud** | Light | Black, white and gray, with no accent color. |
| **Horizon** | Light | Burnt orange on warm white. |
| **Midnight** | Dark | Indigo on near black. |
| **Aurora** | Dark | Teal on deep green. |
| **Twilight** | Dark | Light blue on dark navy. |
| **Nebula** | Dark | Light purple on deep violet. |
| **Eclipse** | Dark | Yellow on pure black. |
| **Starlight** | Dark | Amber on warm charcoal. |

---

## Getting Started

### 1. Via CLI (Source Distribution: "Own Your UI")

```bash
# Initialize SoraUI in your project
npx @soraui/cli init

# Add primitive components
npx @soraui/cli add button dialog data-table

# Add production blocks
npx @soraui/cli add block login-form metric-grid

# Add full-page templates
npx @soraui/cli add template dashboard-page
```

### 2. Via NPM SDK

```bash
# Install core package, primitives, hooks, and Lucide icons
npm install @soraui/react @soraui/core @soraui/hooks lucide-react
```

```tsx
import { ThemeProvider, Button, Card, CardContent } from "@soraui/react";
import "@soraui/react/styles";
import "@soraui/core/theme/presets/midnight.css";

export default function App() {
  return (
    <ThemeProvider defaultTheme="midnight" defaultMode="dark">
      <main style={{ padding: "2rem" }}>
        <Card>
          <CardContent>
            <Button>Save changes</Button>
          </CardContent>
        </Card>
      </main>
    </ThemeProvider>
  );
}
```

---

## AI Coding Agents (Model Context Protocol)

Connect SoraUI to Claude Desktop, Cursor, or Gemini:

```json
{
  "mcpServers": {
    "soraui": {
      "command": "npx",
      "args": ["-y", "@soraui/mcp"]
    }
  }
}
```

Tools available to your agent:

- `soraui_get_context`: Rapid ecosystem overview & architectural guidelines.
- `soraui_search`: Deterministic scoring search across all components, blocks, and templates.
- `soraui_inspect_component` / `soraui_inspect_block`: Full prop tables, WAI-ARIA roles, and boundary rules.
- `soraui_compose_recipe`: Deterministic recipe generator for standard full-page flows.
- `soraui_validate_composition`: Static composition analyzer detecting hardcoded colors (`SORA-TOKEN-001`), backend coupling (`SORA-BOUNDARY-001`), and accessibility oversights (`SORA-A11Y-001`).

---

## Monorepo Packages

| Package                             | Purpose                                                | Version |
| ----------------------------------- | ------------------------------------------------------ | ------- |
| [`@soraui/core`](./packages/core)   | Tokens, 24-key Theme Contract, CSS Presets             | `0.1.3` |
| [`@soraui/hooks`](./packages/hooks) | A11y & interaction primitives (focus trap, escape key) | `0.1.3` |
| [`@soraui/react`](./packages/react) | 47 primitives, 14 blocks, 4 templates, ThemeProvider   | `0.1.3` |
| [`@soraui/cli`](./packages/cli)     | CLI code generator & dependency resolver               | `0.1.3` |
| [`@soraui/mcp`](./packages/mcp)     | Official Model Context Protocol stdio server           | `0.1.3` |

---

## Monorepo Architecture

```text
soraui/
├── apps/
│   ├── docs/           # Documentation Platform & Interactive ThemeScope Playground
│   └── theme-builder/  # Visual token editor, WCAG contrast analyzer, and preset exporter
│
├── packages/
│   ├── core/           # Design tokens, 24-key Theme Contract, preset stylesheets
│   ├── hooks/          # A11y & interaction hooks (focus trap, roving index, escape key)
│   ├── react/          # 47 primitives, 14 blocks, 4 templates, ThemeProvider, ThemeScope
│   ├── cli/            # @soraui/cli code generator & dependency resolution
│   └── mcp/            # Model Context Protocol stdio server for AI coding agents
│
└── registry/           # Single Canonical Source of Truth (registry.json)
```

---

## Development & Testing Suites

```bash
# Install dependencies
pnpm install

# Build all packages & apps
pnpm build

# Run unit tests across all packages
pnpm test

# Run TypeScript typechecks
pnpm typecheck

# Phase 14D: Real Developer Adoption Benchmark (T0 -> T4 across npm, pnpm, yarn, bun)
pnpm test:adoption-benchmark

# Phase 14B: Multi-Package Manager Matrix (npm, pnpm, yarn, bun)
pnpm test:pm-matrix

# Phase 14C: Live MCP stdio Protocol & 11 Tool Validation
pnpm test:ai-agent-mcp
```

---

## License

[MIT](./LICENSE) © SoraUI Contributors
