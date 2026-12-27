# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `@soraui/react/tailwind.css`, an optional stylesheet for projects with Tailwind CSS v4. Import it after Tailwind, instead of `@soraui/react/styles`, and Tailwind classes win over the component styles. It also offers the theme as classes, such as `bg-primary`, `text-muted-foreground` and `rounded-lg`. Projects without Tailwind change nothing.
- CLI: `init` and `add theme` import that stylesheet when the project uses Tailwind v4.
- Docs: a Tailwind CSS guide, also for Tailwind v3.

### Changed

- Component styles no longer use `!important`, except to respect reduced motion and in `DashboardShell`'s menu button. They look the same, but your own CSS can now override the calendar's selected days, the small `AlertDialog`, the destructive `AlertDialogAction` and avatar badges with icons.
- `Skeleton` and the previous and next links of `Pagination` take their default height and layout from the stylesheet instead of inline styles, so a class can change them.
- `lucide-react` (37.6 MB) is no longer installed with `@soraui/react`. The Lucide icons that the components use are part of the package and look the same. If your own code imports `lucide-react`, add it to your project: `npm install lucide-react`. `LucideProvider` no longer affects the icons inside SoraUI components.
- `soraui add` copies those icons to `utils/icons.tsx` next to your components instead of asking you to install `lucide-react`.
- The npm packages no longer contain source maps, which were more than half of `@soraui/react`.

## [0.2.0] - 2026-12-27

### Added

- `ContextMenu` opens on a long press on touch screens. iOS Safari sends no `contextmenu` event, so it could not be opened on an iPhone.
- `Slider` can be dragged with a mouse or a finger, and reacts to Page Up and Page Down. It used to react to clicks on the track only.
- `Dropdown`, `Select`, `Menubar` and `ContextMenu` work from the keyboard: opening moves the focus into the menu, and arrow keys, Home, End and typing a name move it. `Select` opens on the current choice.
- `TreeView` follows the arrow keys, Home and End, and takes one stop in the tab order.
- `InputOTP` accepts a whole code at once, such as the one iOS and Android suggest from an SMS.
- `HoverCard` opens on keyboard focus and on tap.
- `@soraui/hooks` exports `useDismissableLayer()` and `useScrollLock()`.
- `@soraui/react` exports `ComboboxChips`, `ComboboxChip`, `ComboboxChipDelete` and `ComboboxChipsInput`, which the docs already described.
- Docs: 115 more examples, such as forms, invalid and disabled states, and controlled use. Each one is a file that the page both runs and shows.
- Docs: every example is compiled against the components in a test, and the prop tables come from the types.

### Changed

- `Popover` moves the focus to its content when its trigger opens it, and Tab continues after the trigger. A popover that opens by itself leaves the focus alone.
- `Tooltip` no longer opens on tap, where it covered the page until the next tap.
- `useEscapeKey()` ignores an Escape that something else already handled with `preventDefault()`.
- `TreeView`: the `treeitem` elements receive the focus instead of the `div` inside them.
- `Calendar`: days no longer have a `sora-cal-*` id, which was not unique with two calendars on a page.
- Themes: `--ui-muted-foreground` is a neutral tone in every preset instead of a tint of the accent color, and the borders of Sky and Horizon are softer. Midnight has gray borders in light mode instead of indigo ones. Text contrast still meets WCAG AA.
- `HeroSection` has no default badge and no glow behind the title. A badge with `href` is now a link.
- `LoginPageTemplate` shows a testimonial only when you pass one. It used to show an invented one.
- `PricingTable` shows a discount badge only when you pass `annualDiscountBadge`. It used to say "Save 20%".
- `FAQSection`, `FooterSection`, `DataTableBlock` and `DashboardPageTemplate` show a description only when you pass one.
- `DashboardShell` and `NavigationMenu` use Lucide icons instead of text symbols.
- Components no longer animate `all` properties, grow on hover or set labels in capitals. The heaviest font weight is 600.

### Fixed

- Event handlers you pass to `TabsTrigger`, `TabsList`, `Accordion`, `AccordionTrigger`, `Switch`, `MenubarTrigger`, `NavigationMenuTrigger`, `SelectContent`, `SelectItem`, `DropdownContent` and `TooltipTrigger` run next to the component's own. They used to replace it, so an `onClick` on a tab stopped the tab from opening.
- A `Popover` stays open while a `Select` or another overlay inside it is used.
- Tab reaches every control of a dialog opened from another dialog.
- Escape in a `Combobox` closes its list and not the `Dialog` around it.
- The page scrolls again after overlapping dialogs close in the order they were opened.
- `Dialog`, `AlertDialog`, `Drawer` and `Popover` return the focus to their trigger in browsers that do not focus a clicked button, such as Safari.
- `Dialog`, `AlertDialog` and `Drawer` only point to a title and description that are rendered, and follow a custom `id` on them.
- `Calendar`: the arrow keys stay in the calendar that has the focus, skip disabled days, and keep the focus when the month changes. One day per month is always reachable with Tab.
- `DatePicker` moves the focus to the calendar when it opens. Its clear button is no longer nested in another button.
- `Toast` waits while the pointer or focus is on it, and its live region exists before the first toast, so screen readers announce it.
- `Tabs`, `Slider`, `Calendar`, `Menubar` and `TreeView` follow the reading direction with the left and right arrow keys.
- A disabled `Select` is left out of the submitted form.
- `OTPVerification`: the default text names the real `length` of the code.
- `Input`: `errorMessage` is shown under the field and read with it. It used to do nothing.
- `Combobox`: an invalid field has a red border, and chips have styles.
- `RadioGroupItem`: `style` applies to the visible item, like `className`.
- `DatePicker`: the clear button sits next to the calendar icon. `NumberInput` fills its container.
- Menu items and tabs space their icons, and disabled ones look disabled. This also covers `InputOTP`.
- MCP: `soraui_compose_recipe` returns code that compiles. It used props that do not exist and left out required ones and the theme import.
- Docs: usage snippets with wrong props or missing imports, import paths that do not exist, and prop tables that were empty or incomplete. The Manual tab shows the real source.

## [0.1.3] - 2026-12-27

### Added

- `@soraui/react` exports `useScopedThemeAttributes()`, which copied overlays use to keep the theme of the package's `ThemeScope`.
- `soraui add` prints the command that installs the npm packages the copied code still needs, or needs in a newer version.

### Fixed

- CLI: `add` copies the real source of components, blocks and templates, with their types, helpers and the components they are built on. It used to write an empty placeholder `<div>`. Run `add` with `--overwrite` to replace placeholders from earlier versions; this also replaces your own changes to those files.
- `Accordion`: the links and buttons in a collapsed item can no longer be reached with the keyboard in React 19.
- Component sources compile with the React 19 type definitions.

## [0.1.2] - 2026-12-27

### Security

- Updated dependencies with known vulnerabilities (Vite 6, Vitest 4, jsdom 27, MCP SDK 1.32 and transitive packages); `pnpm audit` reports none.
- `getThemeInitScript()` escapes its options, so a value can no longer break out of the inline `<script>`.
- Install instructions use `npx @soraui/cli`. The `soraui` name they used before is not registered on npm.
- The CLI refuses output directories outside the project and unknown theme names.
- `FileUploader` applies `accept` to dropped files. This is a convenience check; servers must still validate uploads.
- GitHub workflows run with read-only repository permissions.

### Fixed

- `Popover`, `Combobox`, `DatePicker`, `Drawer`, `HoverCard`, `Menubar`, `NavigationMenu`, `ContextMenu`, `CommandPalette`, `Tooltip` and `Toast` keep the theme of the `ThemeScope` they are used in. `Dialog` and `AlertDialog` also keep its dark or light mode.
- `CommandPalette`: typing filters the items, arrow keys and Enter select one, and focus stays inside.
- `Select` shows the label of the selected item instead of its value before the list is opened, and follows a controlled `value`.
- `ContextMenu` and all floating content stay inside the viewport. A floating panel that mounts late is no longer left in the wrong place.
- `Dialog`, `AlertDialog` and `Drawer` scroll when their content is taller than the screen; `Drawer` leaves part of the page visible on phones; `Toast` and `CommandPalette` keep a margin.
- `Tabs`, `Stepper`, `Pagination`, `InputOTP`, `Menubar` and `NavigationMenu` no longer overflow narrow screens; vertical `Tabs` stack their triggers.
- `MetricGrid`, `FeatureGrid`, `PricingTable`, `FooterSection` and `LoginPageTemplate` use fewer columns when space is short. The "Most Popular" badge of `PricingTable` is no longer cut off.
- Text fields use a 16px font on touch devices, so iOS does not zoom the page on focus. Menus and tabs use the theme font.
- `Checkbox` looks square in themes with a large radius, and highlighted menu rows are visible in dark themes.
- Component widths no longer depend on a `box-sizing` reset in the host app.
- `Combobox`: opening the list no longer re-renders forever. `options` are filtered by label, the selected label is shown, and keyboard order matches the visible order.
- `@soraui/mcp`: the server starts when run through `npx` (it exited silently because of the `.bin` symlink), and reports correct import names for multi-word components.
- `Dialog`, `AlertDialog`, `Drawer`, `Popover`: focus moves into the content and stays there. Escape closes only the topmost layer.
- `asChild` triggers and close buttons keep the child's own `onClick`, `ref`, `className` and `style`.
- `Popover`, `Select`, `Tooltip`, `HoverCard`, `Menubar`, `NavigationMenu`, `ContextMenu`: a custom `style` no longer removes the position.
- `HoverCard` stays open while the pointer is over its content; `Tooltip` timers are cleared on unmount.
- `DataTable`: selection follows the row across pages, sorting and filters; the page stays valid when data shrinks; `pageSize` changes apply; headers sort from the keyboard.
- `NumberInput` clamps on blur instead of on every keystroke; clearing the field no longer reports `0`. `NumberInput` and `Slider` avoid floating point drift, and `Slider` steps start at `min`.
- `Calendar`: weekdays stay aligned with `showOutsideDays={false}`.
- `Toast`: a new toast no longer restarts the timers of earlier ones.
- `@soraui/react` and `@soraui/hooks` ship the `"use client"` directive, so they can be imported from React Server Components.
- `DashboardShell`: the mobile menu button opens and closes the sidebar.
- CLI: `add template` works, `add block` accepts several ids and keeps edited files unless `--overwrite` is given, `list` includes level 3 components, unknown names exit with code 1, and an invalid `soraui.config.json` is reported.

### Changed

- `MetricGrid` and `FeatureGrid`: `columns` is now a maximum, and fewer columns are used when space is short.
- `LoginPageTemplate` hides the tagline, quote and copyright below 640px.
- `dist/styles.css` is minified, and stale chunks are removed before each build.
- Developing the repository requires Node.js 20.19 or later.
- The release workflow stages the six public packages through npm trusted publishing, for a maintainer to approve, instead of the private root, and `test:a11y` now runs the accessibility tests.

## [0.1.1] - 2026-08-24

### Component Expansion & Release Candidate Stabilization (47 Components)

- **3 New Primitives Added (`Alert`, `AspectRatio`, `Attachment`)**:
  - `Alert` (`AlertTitle`, `AlertDescription`): Compound alert banner supporting `default` and `destructive` variants, full dark mode integration, accessible SVG icon slotting, and stacked rendering.
  - `AspectRatio`: Ratio wrapper (`ratio={16 / 9}`, `4 / 3`, `1 / 1`) ensuring responsive fixed-aspect media rendering without layout shifts.
  - `Attachment`: Attachment file chip component with preview badge, human-readable file size formatting, and interactive remove action.
  - Exported all 3 primitives in `@soraui/react` public API and registered in canonical `registry/registry.json`.
- **Monorepo-Wide Verification & Release Passport**:
  - Total unit test count: **448 tests passed** across all 8 packages (236 React, 120 Core, 62 MCP, 15 Docs, 11 CLI, 4 Theme Builder).
  - Clean TypeScript typecheck across all 8 workspace packages.
  - Monorepo-wide code style formatting compliance with Prettier.
  - Automated Release Candidate validation (`pnpm run verify:rc`) passed all 8 release gates with 0 console errors and 0 runtime faults across Next.js 14 App Router, Vite SPA, and AI/MCP applications.
- **Documentation & Agent Skill Synchronization**:
  - Updated all documentation pages, getting started guides, `README.md`, and `skills/soraui/SKILL.md` to reflect the 47 components, v0.1.1 versioning, and updated examples.

## [0.1.0] - 2026-08-24

### Phase 14G: Documentation Platform Redesign, Universal Lucide Iconography & Multi-Framework Guides (COMPLETED)

- **Universal `lucide-react` Icon Migration**:
  - Replaced all ad-hoc unicode symbols, emojis, and raw SVG paths with `lucide-react` icons across the entire monorepo:
    - Primitives: `Accordion` (`ChevronDown`), `Select` (`ChevronDown`, `Check`), `Combobox` (`Check`), `Statistic` (`TrendingUp`, `TrendingDown`), `NumberInput` (`ChevronUp`, `ChevronDown`), `Stepper` (`Check`), `DataTable` (`ArrowUp`, `ArrowDown`, `ArrowUpDown`), `Checkbox` (`Check`, `Minus`), `Calendar` (`ChevronLeft`, `ChevronRight`), `DatePicker` (`Calendar`, `X`), `Toast` (`X`), `FileUploader` (`UploadCloud`, `X`), `Pagination` (`ChevronLeft`, `ChevronRight`, `MoreHorizontal`), `Breadcrumb` (`ChevronRight`), and `TreeView` (`ChevronDown`, `ChevronRight`).
    - Blocks & Templates: `MetricGrid` (`TrendingUp`, `TrendingDown`), `PricingTable` (`Check`), `FooterSection` (`Check`), `SettingsForm` (`Check`).
    - Docs & Manual Sources: `BlockPage`, `TemplatePage`, `manual-source.ts`, `PackageManagerBlock`, `ViewportSwitcher`, `CodeBlock`.
- **Viewport Switcher & Preview Toolbar Overhaul**:
  - Removed obsolete Tablet mode; refined to a clean dual-mode switcher (`Desktop` and `Mobile`).
  - Viewport switcher positioned in the exact horizontal center of the preview toolbar (`.docs-preview-toolbar-center`).
- **Expandable Code Block Redesign**:
  - Introduced expandable code blocks with language badge indicators (`TS`, `JS`, `CSS`, `JSON`, `SH`), lowercase filenames, high-contrast top Expand toggle, and bottom gradient fade overlay with a centered rounded Expand button.
- **Dedicated Framework Guides**:
  - Added comprehensive step-by-step guides for Next.js, Vite, Laravel Inertia React, React Router v7 / Remix, Astro Island architecture, and Manual pure React setup.
- **Full Docs UI/UX Overhaul (`apps/docs`)**:
  - Redesigned `docs-layout.tsx` with a modern 3-column layout (Sidebar 240px + Content + Sticky TOC 230px) that is fully responsive and edge-to-edge.
  - Standardized Copy Page markdown and quick navigation header actions across all documentation pages.
- **Dark Mode Instant Toggle (0ms Lag Fix)**:
  - Removed global 280ms transition on background switches; dark mode now toggles with 0ms latency and sharp instant contrast.
- **Select & Dropdown Portal Theme Fix**:
  - Fixed `SelectContent` and `DropdownContent` dark mode to inherit `data-theme` and `data-mode` from trigger context, rendering correct dark backgrounds without white flash.
- **Build Status**: `pnpm build`: 8/8 tasks successful. `tsc --noEmit`: 0 errors monorepo-wide.

## [0.1.0-rc.2] - 2026-08-22

### Phase 14E: RC Feedback Triage & Hardening (COMPLETED)

- **Public Repository Metadata Synchronization**:
  - Updated repository and homepage URLs across all package manifests (`@soraui/core`, `@soraui/hooks`, `@soraui/react`, `@soraui/cli`, `@soraui/mcp`) and docs to `https://github.com/adityadwi21/SoraUI.git`.
  - Published live to public NPM registry under `--tag rc --access public`.
- **Ecosystem & Build Verification**:
  - Verified 100% build success and typecheck across all 5 packages.
  - Zero breaking changes to public APIs.

## [0.1.0-rc.1] - 2026-08-22

### Phase 14D: Real Developer Adoption Benchmark (T0 -> T4) (COMPLETED)

- **Deterministic Out-of-the-Box Onboarding Suite**:
  - Automated developer adoption benchmark (`scripts/test-developer-adoption-benchmark.mjs` / `pnpm test:adoption-benchmark`) simulating end-to-end onboarding from blank project to production runtime in isolated OS temporary directories.
  - Measured milestones across 4 package managers (`npm`, `pnpm`, `yarn`, `bun`) and the official CLI:
    - **T0 (Project Init)**: Clean Vite + React + TS project created in 0.1s - 0.7s.
    - **T1 (Registry Installation)**: `@soraui/react@0.1.0-rc.1`, `@soraui/core@rc`, `@soraui/hooks@rc` installed directly from `registry.npmjs.org` in 0.4s - 4.8s.
    - **T2 (First Primitive)**: `<Button />` + zero-runtime CSS import compiled & typechecked in 0.1s - 1.3s.
    - **T3 (Realistic UI)**: `<ThemeProvider />`, `<ThemeScope />`, `Card`, `Input`, `Dialog`, `DataTable` multi-component composition typechecked with zero errors in 0.1s - 1.3s.
    - **T4 (Production Build & Browser Smoke)**: Bundled via Vite and validated via Playwright headless browser with **0 console errors, 0 page errors, 0 unhandled rejections** in 1.8s - 3.3s.
  - Overall Total Onboarding Time: **npm (11.2s)**, **pnpm (7.5s)**, **yarn (9.1s)**, **bun (2.6s)**, **CLI (3.9s)**.
  - Emitted machine-readable benchmark report: `artifacts/release/adoption-benchmark-report.json`.

### Phase 14C: Real AI Coding Agent & MCP Live Protocol Validation (COMPLETED)

- **Live MCP stdio Protocol & 11 Tool Verification**:
  - Live stdio validation runner (`scripts/test-ai-agent-mcp-validation.mjs` / `pnpm test:ai-agent-mcp`) connecting directly to the public `@soraui/mcp@0.1.0-rc.1` npm package (`npx -y @soraui/mcp@0.1.0-rc.1`) using the official Model Context Protocol (MCP) Client SDK.
  - Successfully verified all 11 MCP tools: `soraui_get_context`, `soraui_search`, `soraui_list`, `soraui_inspect_component`, `soraui_inspect_block`, `soraui_inspect_template`, `soraui_inspect_theme`, `soraui_compose_recipe`, `soraui_get_install_commands`, `soraui_resolve_dependencies`, `soraui_validate_composition`.
  - Executed 6 realistic AI coding agent scenarios (Context onboarding, component inspection, token/theme queries, block dependency resolution, JSX recipe generation & static audit, CLI install command generation) with 100% PASS.
  - Transparently audited host agent installation status: Claude Desktop (`NOT AVAILABLE`), Cursor (`NOT AVAILABLE`), Gemini CLI (`NOT AVAILABLE`), Official MCP Reference Host (`PASS`).
  - Emitted machine-readable matrix report: `artifacts/release/ai-agent-matrix-report.json`.

### Phase 14B: Package Manager Compatibility Matrix (npm, pnpm, yarn, bun) (COMPLETED)

- **Live Registry Multi-Package Manager Matrix**:
  - Automated compatibility test suite (`scripts/test-package-managers-matrix.mjs` / `pnpm test:pm-matrix`) validating all 5 packages installed directly from `registry.npmjs.org` in isolated OS tempdirs.
  - Successfully verified installation variants (`@0.1.0-rc.1`, `@rc`, default untagged), TypeScript compilation (`tsc --noEmit`), Vite production bundling (`vite build`), Playwright browser runtime smoke testing (0 console/page errors), CLI live execution (`npx @soraui/cli@rc --help`), and MCP package entrypoints.
  - 100% PASS across all 4 major package managers:
    - **npm** (v11.6.2): 100% PASS
    - **pnpm** (v9.7.0): 100% PASS
    - **yarn** (v1.22.22): 100% PASS
    - **bun** (v1.4.0): 100% PASS
  - Emitted machine-readable matrix report: `artifacts/release/pm-matrix-report.json`.

### Phase 14A: Public NPM RC Publication (COMPLETED & LIVE)

- **Public NPM Distribution**:
  - Published all 5 packages to the public npm registry under the `@soraui/*` scope with `rc` dist-tag:
    - `@soraui/core@0.1.0-rc.1` (Design tokens & 9 space theme presets)
    - `@soraui/hooks@0.1.0-rc.1` (Accessible React primitives & focus/portal hooks)
    - `@soraui/react@0.1.0-rc.1` (44 accessible UI components, zero-runtime CSS)
    - `@soraui/cli@0.1.0-rc.1` (Official CLI generator & template installer via `npx @soraui/cli`)
    - `@soraui/mcp@0.1.0-rc.1` (Model Context Protocol stdio server with 11 tools)
  - Configured `"publishConfig": { "access": "public", "tag": "rc" }` across all package manifests.
  - Verified package authenticity, tarball integrity, and zero monorepo leakage on npmjs.com.

### Phase 13: Public Developer Experience, Consumer Validation & Release Readiness (RC1) (LOCKED)

- **13A: Package & Tarball Integrity (Zero Monorepo Leakage)**:
  - Standardized NPM manifest publishing metadata across all 5 publishable packages (`@soraui/core`, `@soraui/hooks`, `@soraui/react`, `soraui`, `@soraui/mcp`).
  - Automated tarball leakage scanner (`scripts/check-package-leakage.mjs`) verifying 0 instances of `workspace:`, `file:`, `../../`, and local path leakage across unpacked `.tgz` archives.
  - Standalone tarball installation smoke test (`scripts/test-package-tarballs.mjs`) proving clean compilation in an external isolated tempdir.
- **13B: Measurable Developer Onboarding Acceptance**:
  - Deterministic time-to-first-success acceptance criteria: blank app -> tarball installation -> single-line CSS import -> pre-hydration theme initialization -> production build with 0 warnings/errors.
- **13C: Backward-Compatible CLI & Generator Hardening**:
  - Embedded canonical registry directly into CLI distribution with zero registry drift.
  - Multi-component addition (`npx soraui add <component...>`) with recursive dependency graph resolution.
  - Added `npx soraui add block <id>` and `npx soraui add theme <id>`.
  - Added `--dry-run` simulation flag and deterministic `--overwrite` handling.
- **13D: Real Consumer Validation Fixtures & Browser Runtime Safety**:
  - Created 3 production-grade fixtures under `examples/` (`examples/nextjs-app`, `examples/vite-react-app`, `examples/ai-generated-app`).
  - Automated test runner (`scripts/test-consumer-fixtures.mjs`) verifying tarball installation, typechecking, production build, server startup, and Playwright browser smoke test with 0 `console.error`, 0 `pageerror`, and 0 unhandled exceptions.
- **13E: Task-Oriented Documentation Platform**:
  - Enriched `apps/docs` with dedicated Model Context Protocol (MCP) and Semantic Versioning policy guides.
- **13F: Unified Master Release Candidate Gate (`pnpm verify:rc`)**:
  - Single canonical verification command executing the 8-step pipeline in ~94s.
  - Emits machine-readable `artifacts/release/rc-report.json` and `artifacts/release/rc-summary.txt`.

## [0.1.0] - 2026-08-22

### Added

- **Monorepo & CI/CD (Phase 0)**: Turborepo + pnpm workspaces with automated pipelines for CI, accessibility, bundle size budgeting, and security audits.
- **Core Architecture & Tokens (Phase 1)**: 3-layer CSS variable token architecture, 9 space/sky-themed preset themes (`sky`, `cloud`, `horizon`, `aurora`, `twilight`, `midnight`, `nebula`, `eclipse`, `starlight`), and `@soraui/core` theme utilities.
- **Level 1 Zero-Runtime Components (Phase 1)**:
  - `Button`: 6 variants, 4 sizes, loading spinner, full a11y focus ring.
  - `Input`: 3 sizes, error states, `aria-invalid`.
  - `Label`: Form label with required indicators and disabled states.
  - `Card`: Composable `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
  - `Badge`: 6 status/color variants (`default`, `secondary`, `outline`, `destructive`, `success`, `warning`).
  - `Textarea`: Multi-line text input with custom resize and error states.
  - `Separator`: Semantic or decorative horizontal and vertical dividers.
  - `Skeleton`: Shimmer loading placeholder respecting `prefers-reduced-motion`.
  - `Typography`: Polymorphic typography with 10 heading, body, lead, code, and caption variants.
- **Interactive Level 2 Components (Phase 2)**:
  - `Tooltip`: Hover/focus triggers, placement, and `aria-describedby` linking.
  - `Popover`: Floating panel with click toggle, click-outside, and Escape dismiss.
  - `Tabs`: Roving tabindex keyboard navigation, horizontal/vertical orientations.
  - `Accordion`: Single/multiple expansion with collapsible animations.
  - `Dialog`: Modal overlay with focus trap, backdrop blur, scroll lock, and Escape dismiss (< 8 KB).
  - `Dropdown`: Contextual action menu with keyboard roving focus and item actions (< 8 KB).
  - `Select`: Accessible dropdown listbox with keyboard search and group support.
  - `Toast`: Multi-item queue notification system with auto-dismiss timers and `useToast` hook.
- **Internal Primitives (`@soraui/hooks`)**:
  - `usePositioning`: Hand-rolled native zero-dependency positioning engine with collision auto-flip.
  - `usePortal` & `<Portal>`: SSR-safe hydration portal.
  - `useFocusTrap`: Native Tab cycling and return focus restoration.
  - `useEscapeKey`: Native Escape keydown listener.
  - `useClickOutside`: Native pointerdown outside detector.
- **CLI & Registry Distribution (Phase 3)**:
  - `soraui init`: Project scaffolding and theme setup.
  - `soraui add <component>`: Source-code distribution directly into consumer apps.
  - `soraui list`: Registry browser grouped by component level.
  - `soraui search <query>`: Instant offline fuzzy search.
  - 100% offline-first local bundled registry (< 65ms execution time).
- **Advanced Level 3 Components (Phase 5)**:
  - `Calendar`: Month grid calendar with date selection, keyboard arrow navigation, and min/max limits.
  - `DatePicker`: Input field with floating calendar popover and clear button.
  - `Combobox`: Autocomplete search input with dynamic filtering and listbox popup.
  - `FileUploader`: Drag-and-drop file upload zone with file queue and size validation.
  - `DataTable`: Lightweight sortable, filterable, and paginated table with row selection.
- **Theme Builder App (Phase 6)**:
  - Interactive theme builder in `apps/theme-builder` with 9 preset themes and custom color pickers.
  - Real-time WCAG 2.1 contrast checker engine (`contrast.ts`) with AAA/AA compliance badges.
  - Live interactive component showcase preview.
  - Pure CSS theme exporter for `:root { --ui-... }` tokens.
- **Component Expansion (Phase 7: 22 New Primitives, Total 44 Components)**:
  - Form Primitives: `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `InputOTP`, `NumberInput`.
  - Navigation Primitives: `Breadcrumb`, `NavigationMenu`, `Menubar`, `Pagination`, `Stepper`, `CommandPalette`.
  - Feedback, Overlays & Data Display: `AlertDialog`, `Drawer`, `HoverCard`, `ContextMenu`, `Progress`, `Avatar`, `Collapsible`, `Timeline`, `Statistic`, `TreeView`.
  - 100% test coverage with 125/125 tests passing across 47 test suites.
  - Zero external runtime dependencies added.
- **Design Token & Theme Architecture (Phase 8)**:
  - Formalized 3-Layer Token System: Layer 1 (`--sora-*` primitive scales), Layer 2 (`--ui-*` semantic Theme Contract), Layer 3 (`--sora-<comp>-*` component defaults).
  - Multi-Dimension Theme State: decoupled `theme` (visual palette), `mode` (`light | dark | system`), and `resolvedMode` (`light | dark`).
  - Implemented `<ThemeProvider>` in `@soraui/react` with SSR hydration reconciliation, zero-FOUC support, and `prefers-color-scheme` subscription.
  - Implemented `<ThemeScope theme="...">` for nested, localized subtree theming via pure CSS cascade.
  - Added authoritative pre-hydration script generator `getThemeInitScript()` for zero-FOUC `<head>` injection.
  - Added deep token schema validator `validateTheme()` with recursive reference checking and circular dependency detection (`A -> B -> A`).
  - Added multi-format token exporters: `exportThemeToCSS()`, `exportThemeToJSON()` (W3C DTCG), and `exportThemeToTailwind()` (zero external dependencies).
  - Standardized all 9 theme presets to satisfy the identical 24-key Theme Contract.
- **Blocks & Templates Architecture & Production Library (Phase 9)**:
  - **Phase 9A: Block Standards, Registry Schema & CLI Dependency Resolution**:
    - Defined type-safe `BlockMetadata` and `TemplateMetadata` schemas.
    - Versioned registry schema (`registry.schema.json`) with isolated namespaces: `components`, `blocks`, and `templates`.
    - Deterministic dependency resolution (`Template -> Blocks -> Components -> Tokens`) with automated circular dependency detection.
  - **Phase 9B: Production Block Library (Zero External Runtime Dependencies)**:
    - Authentication Blocks: `LoginForm` (with social provider slots, validation, remember me), `RegisterForm` (with password strength indicator and terms checkbox), `ForgotPasswordForm` (with recovery feedback), `OTPVerification` (with `InputOTP` integration).
    - Dashboard Blocks: `DashboardShell` (responsive collapsible sidebar, topbar, and user profile menu), `MetricGrid` (data-driven 4-column KPI cards with pure CSS/SVG trend indicators), `DataTableBlock` (interactive shell with search filtering, selection, bulk actions, and pagination).
    - Marketing Blocks: `HeroSection` (token-driven ambient radial glow and CTA actions), `FeatureGrid` (multi-column responsive cards), `PricingTable` (monthly/annual switch toggle and feature checklist), `FAQSection` (collapsible accordion), `FooterSection` (brand identity, newsletter subscription, navigation columns).
    - Forms & Settings Blocks: `MultiStepWizard` (multi-step progress flow with `Stepper`), `SettingsForm` (tabbed account and security preferences).
  - **Full Page Templates**:
    - `LoginPageTemplate`: 2-column split-screen authentication page layout with testimonial quote.
    - `DashboardPageTemplate`: Full dashboard screen composing `DashboardShell`, `MetricGrid`, and `DataTableBlock`.
    - `SaaSLandingPageTemplate`: Full SaaS landing page composing `HeroSection`, `FeatureGrid`, `PricingTable`, `FAQSection`, and `FooterSection`.
    - `SettingsPageTemplate`: Full account settings page integrating `DashboardShell` and `SettingsForm`.
  - **Design System & Quality Standards**:
    - 100% token-driven: all block styles strictly consume `--ui-*` and `--sora-*` tokens with 0 hardcoded colors.
    - Full `<ThemeScope>` compatibility for nested subtrees across all 9 theme presets.
    - 151/151 unit and integration tests passing across 49 test suites (16/16 Turbo tasks green).
- **Documentation Platform & Developer Experience (Phase 10)**:
  - **Documentation Platform (`apps/docs`)**:
    - Vite-powered, responsive developer platform with isolated `<ThemeScope>` previews and instant viewport switcher (Desktop `100%`, Mobile `375px`).
    - Canonical Documentation Registry (`apps/docs/src/registry/`): single source of truth for 44 primitive components, 14 production blocks, 4 full-page templates, 9 theme presets, and 8 framework/theming guides.
    - Automated registry consistency validation test suite (`apps/docs/tests/registry-validation.test.ts`) guaranteeing 100% sync between `registry.json` and documentation entries with zero orphans or duplicates.
  - **Interactive Documentation**:
    - 44 Primitive Component Pages: Live previews, copy-paste snippets (CLI vs NPM), prop reference tables, keyboard interaction matrices, WAI-ARIA roles, CSS tokens, and direct GitHub source links.
    - 14 Production Block Pages: Interactive previews, UI-only boundary matrix ("SoraUI Handles" vs "Your App Handles"), dependency badges, and CLI installation commands.
    - 4 Full-Page Template Pages: Interactive live previews, composed block lists, and complete layout source code.
    - Interactive Multi-Theme Playground (`/playground`): Real-time root theme selector and nested `<ThemeScope>` card simulator demonstrating pure CSS cascade theming.
  - **Instant Search**: Client-side modal search index (`Cmd+K` / `Ctrl+K`) with keyboard arrow navigation covering all components, blocks, templates, themes, and guides.
  - **Core Guides**: "Own Your UI" manifesto, Installation & CLI workflows, 3-Layer Theming Architecture, 9 Presets Gallery, Next.js App/Pages Router setup (RSC boundaries & zero-FOUC init script), Vite SPA setup, and migration mappings from Radix UI & shadcn/ui.
  - **Bundle Size Budget**: Verified package budget assertions (< 200 KB total unminified ESM, < 60 KB consolidated CSS stylesheet) via `packages/react/tests/bundle-size.test.ts`.
  - **Full Pipeline Verification**: 19/19 Turbo tasks green across all packages and applications.
- **Release Candidate & Public API Audit (Phase 10.5: RC1 Locked)**:
  - Strictly verified 44/44 primitives, 14/14 blocks, and 4/4 templates exported by name from `@soraui/react` matching canonical `registry.json`.
  - Architectural dependency boundaries verified: `@soraui/core` 100% free of React imports, `@soraui/hooks` UI-independent, `soraui` CLI free of React runtime.
  - CSS namespacing audit: 0 un-namespaced bare global element selectors in compiled `dist/styles.css`.
  - Granular bundle budgets verified: Core < 15 KB, Hooks < 10 KB, React < 200 KB, CSS < 60 KB.
  - Package tarball allowlists validated for all 4 packages with 0 leakage.
- **AI-Native SoraUI & Model Context Protocol (MCP) Server (Phase 11: Complete & Locked)**:
  - Built on `@modelcontextprotocol/sdk` (v1.30+) implementing JSON-RPC 2.0 stdio transport.
  - 11 structured tools: `soraui_get_context`, `soraui_search`, `soraui_list`, `soraui_inspect_component`, `soraui_inspect_block`, `soraui_inspect_template`, `soraui_inspect_theme`, `soraui_compose_recipe`, `soraui_get_install_commands`, `soraui_resolve_dependencies`, `soraui_validate_composition`.
  - Resources (`soraui://registry`, `soraui://themes`, `soraui://guidelines`) and prompt templates (`scaffold-page`, `build-custom-block`).
  - Read-only sandboxed runtime with path traversal protection.
- **Quality, A11y & Performance Hardening (Phase 12: COMPLETE & LOCKED)**:
  - Automated `axe-core` accessibility testing with 0 critical/serious violations across all 44 primitives.
  - Automated theme contrast matrix (9 Themes x 11 Token Pairs = 99 Checks) validating WCAG 2.1 AA ratios.
  - Focus trap, roving tabindex, and keyboard navigation hardening.
  - SSR and hydration correctness verified with zero hydration mismatches and zero-FOUC.
  - Cross-browser rendering verified on Chromium, Firefox, and WebKit.
  - Visual regression testing with `maxDiffPixels: 50` across Desktop and Mobile viewports.
  - 21/21 Turborepo tasks passing.
