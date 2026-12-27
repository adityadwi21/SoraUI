# Contributing to SoraUI

Thank you for your interest in contributing to SoraUI! This guide explains how to set up the project and contribute effectively.

---

## Development Philosophy

Before contributing, please understand our core principles:

> **Build fast. Ship less. Own your UI.**

- **Lightweight first** : every addition must justify its bundle cost
- **CSS over JS** : if it can be CSS, it should be CSS
- **Accessibility is not optional** : every component must pass a11y checks
- **No unnecessary abstractions** : keep component APIs simple
- **Built-in Lucide icons** : components and blocks use Lucide icons from `packages/react/src/utils/icons.tsx`, never `lucide-react` itself, which would add 37 MB to every install

---

## Setup

### Prerequisites

- Node.js >= 20.19
- pnpm >= 9

### Install

```bash
git clone https://github.com/adityadwi21/SoraUI.git
cd soraui
pnpm install
pnpm build
```

---

## Working on a Component

Each component must have these 4 files minimum:

```text
packages/react/src/components/{name}/
├── {name}.tsx           # Implementation
├── {name}.types.ts      # TypeScript types
└── {name}.test.tsx      # Unit + accessibility tests
```

### Component Rules

1. No hardcoded hex colors : use `var(--ui-*)` CSS variables only
2. No JS for behavior that CSS can handle
3. Must pass: TypeScript check, Vitest, a11y tests
4. Must be within performance budget (see ARCHITECTURE.md)
5. Must support keyboard navigation, ARIA, and focus management
6. Icons come from `packages/react/src/utils/icons.tsx`. To add one, copy its shapes from [lucide.dev](https://lucide.dev) under its Lucide name; `tests/icons.test.tsx` compares it with the original

The docs show most examples as HTML and Blade too. The HTML is written from the
React example: run `pnpm generate:html` in `apps/docs` after changing one. For
Blade, add `<example>.blade.php` next to the React example when Laravel can do
more than repeat the HTML, such as a loop or a validation message. Behaviour
without React lives in `packages/react/src/html.ts`.

---

## Testing

```bash
pnpm test           # All unit tests
pnpm typecheck      # TypeScript check
pnpm lint           # ESLint, including the rules for React hooks
pnpm test:browser   # Playwright: Chromium, Firefox, WebKit and touch screens
```

`pnpm test:browser` needs the browsers once: `npx playwright install --with-deps`.
The tests open the small app in `tests/browser-compat/fixture`, not the docs site;
add a scenario there when you change how a component behaves.

WebKit is the engine of Safari, not Safari itself. Before a release, check on a
real iPhone: long press on `ContextMenu`, an SMS code in `InputOTP`, scrolling
behind an open `Dialog`, and VoiceOver.

---

## Changesets and Releases

Run `pnpm changeset` when a change matters to users of the packages, and commit
the file it creates. Pick the bump and write one or two sentences for the
changelog:

- `patch` lands under "Fixed", `minor` under "Added". Start the text with a
  heading such as `### Changed` to choose another section.
- The docs changelog page lists it as unreleased right away, so there is no need
  to edit `CHANGELOG.md` or the page yourself.
- All packages share one version, so it does not matter which one you pick.

To release:

1. Run `pnpm version-packages`. It bumps every package, the registry and the
   docs, and moves the changesets into `CHANGELOG.md`.
2. Summarise the release in `apps/docs/src/pages/guides/changelog-page.tsx`, run
   `pnpm build` and the checks above, and merge the pull request.
3. Create the `vX.Y.Z` tag on that commit. The release workflow stages the
   packages on npm, where a maintainer approves them.

Never run `changeset publish`: it would skip the staging step.

---

## Pull Request Checklist

Before submitting a PR:

- [ ] All tests pass
- [ ] TypeScript check passes
- [ ] ESLint passes
- [ ] Component is within bundle budget
- [ ] No hardcoded colors : all via CSS variables
- [ ] Keyboard navigation works
- [ ] ARIA attributes correct
- [ ] Icons come from `utils/icons.tsx`
- [ ] Added entry to registry metadata
- [ ] Added a changeset (`pnpm changeset`)

---

## Code of Conduct

Please read [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).
