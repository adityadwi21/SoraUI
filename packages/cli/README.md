# @soraui/cli

> Official Command Line Interface for SoraUI: Add accessible components, production blocks, and page templates directly into your codebase.

---

## Quick Start

### Initialize SoraUI in your project

```bash
# Using npx
npx @soraui/cli init

# Or using pnpm dlx
pnpm dlx @soraui/cli init

# Or start with another theme preset
npx @soraui/cli init --theme midnight
```

---

## Adding Components & Blocks

### Add UI Primitives

```bash
npx @soraui/cli add button
npx @soraui/cli add dialog select card tabs
```

### Add Production Blocks

```bash
npx @soraui/cli add block login-form
npx @soraui/cli add block metric-grid
npx @soraui/cli add block dashboard-shell
```

### Add Full-Page Templates

```bash
npx @soraui/cli add template dashboard-page
npx @soraui/cli add template login-page
```

### What gets written

`add` copies the real source code, so you can edit it freely:

- Components go to `components/ui` (or the `componentsPath` in `soraui.config.json`), next to their `.types.ts` file. Shared helpers go to its `utils` folder.
- Blocks go to `components/blocks` and templates to `components/templates`.
- Components that an item is built on are added too. For example, `date-picker` also adds `calendar` and `popover`.

Files that already exist are kept unless you pass `--overwrite`, which also replaces your own changes to them.

The code uses `@soraui/react` and `@soraui/core` for styles and themes, and some components use `@soraui/hooks`. The icons of a component are copied with it, to `utils/icons.tsx`. When one is missing, `add` prints the command that installs it.

---

## Discovery Commands

### List all available items

```bash
npx @soraui/cli list
```

### Search registry

```bash
npx @soraui/cli search auth
npx @soraui/cli search modal
```

---

## Options & Flags

| Command | Flag                 | Description                                                |
| ------- | -------------------- | ---------------------------------------------------------- |
| `init`  | `-t, --theme <name>` | Theme preset to use (default: `sky`)                       |
| `init`  | `-p, --path <dir>`   | Output directory for components (default: `components/ui`) |
| `add`   | `-o, --overwrite`    | Replace files that already exist                           |
| `add`   | `-d, --dry-run`      | Show what would be written without writing it              |

---

## License

MIT © 2026 SoraUI Contributors
