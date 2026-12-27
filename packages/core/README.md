# @soraui/core

> Design tokens and nine themes for SoraUI, as CSS variables.

[![npm version](https://img.shields.io/npm/v/@soraui/core.svg)](https://www.npmjs.com/package/@soraui/core)
[![license](https://img.shields.io/npm/l/@soraui/core.svg)](https://github.com/adityadwi21/SoraUI/blob/main/LICENSE)

---

## Installation

```bash
# Using npm
npm install @soraui/core

# Using pnpm
pnpm add @soraui/core

# Using yarn
yarn add @soraui/core

# Using bun
bun add @soraui/core
```

---

## 3-Layer Token Engine

SoraUI decouples raw color scales from semantic application contracts:

1. **Layer 1: Primitive Scales (`--sora-*`)**: Raw, unopinionated color steps, typography scales, spacing units, and radius tokens.
2. **Layer 2: Semantic Theme Contract (`--ui-*`)**: 24-key universal theme contract across light and dark modes (`--ui-background`, `--ui-foreground`, `--ui-primary`, `--ui-border`, `--ui-radius`, etc.).
3. **Layer 3: Component Defaults (`--sora-<comp>-*`)**: Granular component-level overrides with safe fallback cascades.

---

## Nine themes

Each has a light and a dark version. Tests check the text colors for WCAG 2.1 AA contrast.

- **Sky**: Clear blue on white. The default theme.
- **Cloud**: Black, white and gray, with no accent color.
- **Horizon**: Burnt orange on warm white.
- **Midnight**: Indigo on near black.
- **Aurora**: Teal on deep green.
- **Twilight**: Light blue on dark navy.
- **Nebula**: Light purple on deep violet.
- **Eclipse**: Yellow on pure black.
- **Starlight**: Amber on warm charcoal.

---

## Anti-FOUC SSR Initialization

Prevent Flash of Unstyled Content (FOUC) during SSR hydration in Next.js / Remix / Astro:

```tsx
import { getThemeInitScript } from "@soraui/core";

export default function Document() {
  return (
    <html>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: getThemeInitScript({
              defaultTheme: "sky",
              defaultMode: "system",
            }),
          }}
        />
      </head>
      <body>...</body>
    </html>
  );
}
```

---

## License

MIT © 2026 SoraUI Contributors
