---
"@soraui/react": minor
"@soraui/cli": minor
"@soraui/mcp": minor
---

- 24 components: `Bubble`, `ButtonGroup`, `Carousel`, `CodeBlock`, `DirectionProvider`, `Empty`, `Field`, `InputGroup`, `Item`, `Kbd`, `Marker`, `Message`, `MessageScroller`, `NativeSelect`, `Questionnaire`, `ResizablePanelGroup`, `ScrollArea`, `Sheet`, `Sidebar`, `Spinner`, `Table`, `Toggle`, `ToggleGroup` and `Trace`. None of them needs another package.
- `Chart`, `Form` and `DataGrid` connect SoraUI to Recharts, React Hook Form and TanStack Table. Each has an entry point of its own (`@soraui/react/chart`, `/form` and `/data-grid`), and you only install the package of the one you use.
- `@soraui/react/styles/<component>.css` holds the styles of one component and the ones it is made of. Load `styles/base.css` first. `@soraui/react/styles` still has everything, and grew from 80 KB to 125 KB (20 KB gzipped).
- `Dropdown`, `ContextMenu` and `Menubar` have checkbox items, radio items, groups, shortcuts and submenus. `ContextMenu` also has labels, separators and `destructive` items.
- `Slider` takes a list of values for a range, and `orientation="vertical"`.
- `Drawer` opens from any side with `side` on `DrawerContent`, and has a `DrawerHandle`.
- `useToast()` returns `promise()` and `update()`. Toasts have `info`, `warning` and `loading` variants, an `icon`, and `ToastProvider` a `position`.
- `InputOTP` has `groupSize` and `characters`. `Switch` has `size="sm"`, `TabsList` `variant="line"`, `HoverCardContent` `placement`, and `Alert` an `AlertAction`.
- `Command`, `CommandGroup`, `CommandSeparator` and `CommandShortcut` build a command list without a dialog.
- Every form control has a red border with `aria-invalid`.
- Docs: 235 more examples, laid out like the shadcn/ui pages.
