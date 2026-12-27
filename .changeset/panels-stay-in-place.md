---
"@soraui/hooks": patch
"@soraui/react": patch
---

- `Dropdown`, `Select`, `Popover`, `Tooltip` and other panels follow their trigger when content appears above it, and hide when it is scrolled out of its container.
- A menu longer than the screen scrolls next to its trigger. It used to cover it.
- `ContextMenu` opens upwards near the bottom of the screen instead of under the pointer.
