---
"@soraui/react": minor
"@soraui/cli": minor
---

- `@soraui/react/tailwind.css`, an optional stylesheet for projects with Tailwind CSS v4. Import it after Tailwind, instead of `@soraui/react/styles`, and Tailwind classes win over the component styles. It also offers the theme as classes, such as `bg-primary`, `text-muted-foreground` and `rounded-lg`. Projects without Tailwind change nothing.
- CLI: `init` and `add theme` import that stylesheet when the project uses Tailwind v4.
- Docs: a Tailwind CSS guide, also for Tailwind v3.
