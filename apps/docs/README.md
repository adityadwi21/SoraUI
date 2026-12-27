# SoraUI Documentation Platform

Official interactive documentation platform for SoraUI, built with Vite, React, and TypeScript.

---

## What is in it

- A page for every component, block and template, with a live example, its code and its props.
- Setup guides for Next.js, Vite, Laravel, React Router, Astro and plain React.
- Search with `Cmd + K` or `Ctrl + K`.

## Keeping the docs right

- Prop tables come from the component types. Run `pnpm generate:props` after you change them.
- `content/components` holds the component pages as Markdown. Run `pnpm generate:content` after you change an example.
- `pnpm test` compiles every example against the components, so a wrong prop or a missing import fails.

---

## Running Locally

```bash
# Start Vite development server
pnpm --filter docs dev

# Run TypeScript typechecks
pnpm --filter docs typecheck

# Build production bundle
pnpm --filter docs build
```
