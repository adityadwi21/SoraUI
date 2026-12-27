# @soraui/hooks

> Lightweight, accessible, zero-dependency React hooks for interactive UI components.

[![npm version](https://img.shields.io/npm/v/@soraui/hooks.svg)](https://www.npmjs.com/package/@soraui/hooks)
[![license](https://img.shields.io/npm/l/@soraui/hooks.svg)](https://github.com/adityadwi21/SoraUI/blob/main/LICENSE)

---

## 📦 Installation

```bash
# Using npm
npm install @soraui/hooks

# Using pnpm
pnpm add @soraui/hooks

# Using yarn
yarn add @soraui/hooks

# Using bun
bun add @soraui/hooks
```

---

## 🛠️ Available Hooks & Utilities

- **`useEscapeKey`**: Accessible keyboard escape key listener with conditional activation.
- **`useClickOutside`**: Reliable click outside listener for popovers, dialogs, and dropdowns.
- **`useFocusTrap`**: WAI-ARIA compliant modal focus trapping with initial focus and restore focus on unmount.
- **`usePositioning`**: Lightweight, collision-aware floating element positioning (no heavy external dependencies).
- **`useDismissableLayer`**: Closes stacked overlays in the right order when the page is pressed.
- **`useScrollLock`**: Stops the page behind an overlay from scrolling, also with several overlays open.
- **`useDirection`**: Reading direction of an element, and arrow keys that follow it.
- **`Portal`**: Render overlay elements cleanly into `document.body` or custom DOM containers.

---

## 📄 License

MIT © 2026 SoraUI Contributors
