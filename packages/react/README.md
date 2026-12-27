# @soraui/react

> 74 React components, 14 blocks and 4 page templates, styled with CSS variables.

[![npm version](https://img.shields.io/npm/v/@soraui/react.svg)](https://www.npmjs.com/package/@soraui/react)
[![license](https://img.shields.io/npm/l/@soraui/react.svg)](https://github.com/adityadwi21/SoraUI/blob/main/LICENSE)

---

## Installation

```bash
# Using npm
npm install @soraui/react @soraui/core @soraui/hooks

# Using pnpm
pnpm add @soraui/react @soraui/core @soraui/hooks

# Using yarn
yarn add @soraui/react @soraui/core @soraui/hooks

# Using bun
bun add @soraui/react @soraui/core @soraui/hooks
```

The icons inside the components are built in, so no icon package is needed. The examples use [`lucide-react`](https://lucide.dev) for their own icons; install it if you want the same ones, or pass icons from any other set.

---

## Setup Styles

Import the styles and one theme in your root layout (`app/layout.tsx` or `src/main.tsx`):

```tsx
import "@soraui/react/styles";
import "@soraui/core/theme/presets/sky.css";
```

`@soraui/react/styles` holds the styles of every component. To load only the styles you use, import them one by one:

```tsx
import "@soraui/react/styles/base.css";
import "@soraui/react/styles/button.css";
import "@soraui/react/styles/dialog.css";
```

### With Tailwind CSS v4 (optional)

Import `tailwind.css` instead of `styles`, in the CSS file that imports Tailwind:

```css
@import "tailwindcss";
@import "@soraui/react/tailwind.css";
@import "@soraui/core/theme/presets/sky.css";
```

Tailwind classes then win over the component styles, as in `<Button className="rounded-full px-8">`, and the theme is available as classes such as `bg-primary` and `text-muted-foreground`.

### Without React

Most components also work as plain HTML, in Laravel Blade, PHP, Django, Go, Vue and more: load `dist/styles.css`, a theme from `@soraui/core` and the small script `dist/html.js`, then copy the HTML from the docs.

---

## Quick Usage

```tsx
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  ThemeProvider,
} from "@soraui/react";

export function App() {
  return (
    <ThemeProvider defaultTheme="sky" defaultMode="system">
      <Card style={{ maxWidth: 420 }}>
        <CardHeader>
          <CardTitle>Invoice 1042</CardTitle>
        </CardHeader>
        <CardContent>Rp 2.450.000, due on 14 January</CardContent>
        <CardFooter>
          <Button>Mark as paid</Button>
        </CardFooter>
      </Card>
    </ThemeProvider>
  );
}
```

---

## What is in it

- 74 components with keyboard navigation, focus handling and ARIA attributes.
- `Chart`, `Form` and `DataGrid` have an entry point of their own, because each needs one more package. You only install it when you use the component:

  | Import                    | Package                 |
  | ------------------------- | ----------------------- |
  | `@soraui/react/chart`     | `recharts`              |
  | `@soraui/react/form`      | `react-hook-form`       |
  | `@soraui/react/data-grid` | `@tanstack/react-table` |

- 14 blocks for sign-in, dashboards, settings and marketing pages.
- 4 page templates: login, dashboard, landing page and settings.
- `ThemeProvider` and `ThemeScope`, for the nine themes in `@soraui/core`.

---

## License

MIT © 2026 SoraUI Contributors
