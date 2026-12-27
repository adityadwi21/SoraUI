import type { KeyboardEvent } from "react";

type ItemRole = "menuitem" | "option";

/** What gets the focus when a menu opens. */
export type MenuFocus = "menu" | "first" | "last";

/** Pointer users get the menu itself, so that no item looks preselected. */
export function focusForClick(e: { detail: number }): MenuFocus {
  return e.detail === 0 ? "first" : "menu";
}

export function focusForKey(key: string): MenuFocus | undefined {
  if (key === "ArrowDown") return "first";
  if (key === "ArrowUp") return "last";
  return undefined;
}

function getItems(menu: HTMLElement, role: ItemRole): HTMLElement[] {
  // "menuitem" also finds menuitemcheckbox and menuitemradio
  return Array.from(
    menu.querySelectorAll<HTMLElement>(
      `[role^="${role}"]:not([disabled]):not([aria-disabled="true"])`,
    ),
  );
}

export function focusMenu(
  menu: HTMLElement | null,
  role: ItemRole,
  target: MenuFocus,
) {
  if (!menu) return;
  const items = getItems(menu, role);
  const item =
    items.find((el) => el.getAttribute("aria-selected") === "true") ??
    (target === "first"
      ? items[0]
      : target === "last"
        ? items[items.length - 1]
        : undefined);
  (item ?? menu).focus();
}

let typed = { text: "", at: 0 };

function findByText(items: HTMLElement[], index: number, key: string) {
  const now = Date.now();
  const text = (now - typed.at < 500 ? typed.text : "") + key.toLowerCase();
  typed = { text, at: now };
  // Repeating one letter steps through the items that start with it
  const repeated = [...text].every((char) => char === text[0]);
  const needle = repeated ? text[0]! : text;
  const start = repeated ? index + 1 : Math.max(0, index);
  return [...items.slice(start), ...items.slice(0, start)].find((item) =>
    (item.textContent ?? "").trim().toLowerCase().startsWith(needle),
  );
}

/** Arrow keys, Home, End and typing a name move the focus between items. */
export function moveMenuFocus(
  e: KeyboardEvent<HTMLElement>,
  menu: HTMLElement | null,
  role: ItemRole,
) {
  if (!menu || e.defaultPrevented) return;
  const items = getItems(menu, role);
  if (items.length === 0) return;
  const index = items.indexOf(document.activeElement as HTMLElement);
  let next: HTMLElement | undefined;

  if (e.key === "ArrowDown") next = items[(index + 1) % items.length];
  else if (e.key === "ArrowUp")
    next = items[index <= 0 ? items.length - 1 : index - 1];
  else if (e.key === "Home") next = items[0];
  else if (e.key === "End") next = items[items.length - 1];
  else if (
    e.key.length === 1 &&
    e.key !== " " &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey
  )
    next = findByText(items, index, e.key);

  if (!next) return;
  e.preventDefault();
  next.focus();
}
