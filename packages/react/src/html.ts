/**
 * Behaviour for SoraUI markup in pages without React. Built to dist/html.js,
 * which runs as a plain script. Everything is handled on the document, so
 * markup that arrives later (Livewire, htmx, Turbo) works without a setup call.
 *
 * The browser does the hard parts: <dialog> traps focus and closes on Escape,
 * the popover attribute closes on Escape and on a click outside. This file adds
 * the position of panels, the keys of menus, and tabs.
 */
const GAP = 4;
const MARGIN = 8;

const target = (event: Event, selector: string) =>
  event.target instanceof Element
    ? event.target.closest<HTMLElement>(selector)
    : null;

const isRtl = (el: Element) => getComputedStyle(el).direction === "rtl";

const clamp = (value: number, max: number) =>
  Math.max(MARGIN, Math.min(value, max));

/** The element that comes after `current` for this key, going round the ends. */
function step(
  items: HTMLElement[],
  current: Element | null,
  key: string,
  next: string,
  previous: string,
): HTMLElement | undefined {
  const index = items.indexOf(current as HTMLElement);
  if (key === "Home") return items[0];
  if (key === "End") return items.at(-1);
  if (key === next) return items[(index + 1) % items.length];
  if (key === previous) return items.at(index < 1 ? -1 : index - 1);
  return undefined;
}

// Dialogs -------------------------------------------------------------------

/** `commandfor` is new in 2025, so older browsers need a hand. */
function runCommand(event: MouseEvent) {
  if (event.defaultPrevented) return;
  const button = target(event, "button[commandfor]");
  if (!button || (button as HTMLButtonElement).disabled) return;
  const dialog = document.getElementById(button.getAttribute("commandfor")!);
  if (!(dialog instanceof HTMLDialogElement)) return;
  const command = button.getAttribute("command");
  if (command === "show-modal" && !dialog.open) dialog.showModal();
  if (command === "close" || command === "request-close") dialog.close();
}

/** The same for `closedby="any"`: a press on the backdrop closes the dialog. */
function closeOnBackdrop(event: PointerEvent) {
  const dialog = event.target;
  if (!(dialog instanceof HTMLDialogElement)) return;
  if (dialog.getAttribute("closedby") !== "any") return;
  const box = dialog.getBoundingClientRect();
  if (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  )
    dialog.close();
}

// Popovers and menus --------------------------------------------------------

const PANEL =
  ".sora-popover__content[popover], .sora-dropdown__content[popover]";
const ITEM = '[role^="menuitem"]:not(:disabled, [aria-disabled="true"])';

/** Open panels with the button that opened each. */
const panels = new Map<HTMLElement, HTMLElement>();

/** Puts a panel next to its button, on the side with room for it. */
function place(panel: HTMLElement, anchor: HTMLElement) {
  const { side = "bottom", align = "start" } = panel.dataset;
  const { style } = panel;
  const box = anchor.getBoundingClientRect();
  const { clientWidth, clientHeight } = document.documentElement;

  style.maxHeight = "";
  const above = box.top - GAP - MARGIN;
  const below = clientHeight - box.bottom - GAP - MARGIN;
  const height = panel.offsetHeight;
  const onTop =
    side === "top"
      ? height <= above || above >= below
      : height > below && above > below;
  style.maxHeight = `${Math.max(120, onTop ? above : below)}px`;
  style.top = `${clamp(
    onTop ? box.top - GAP - panel.offsetHeight : box.bottom + GAP,
    clientHeight - MARGIN - panel.offsetHeight,
  )}px`;

  const width = panel.offsetWidth;
  const toLeft = (align === "start") !== isRtl(anchor);
  const left =
    align === "center"
      ? box.left + (box.width - width) / 2
      : toLeft
        ? box.left
        : box.right - width;
  style.left = `${clamp(left, clientWidth - MARGIN - width)}px`;
}

const placeAll = () => panels.forEach((anchor, panel) => place(panel, anchor));

function onToggle(event: Event) {
  const panel = event.target;
  if (!(panel instanceof HTMLElement) || !panel.matches(PANEL)) return;
  if ((event as ToggleEvent).newState !== "open") {
    panels.delete(panel);
    return;
  }
  const anchor =
    (event as ToggleEvent & { source?: HTMLElement | null }).source ??
    document.querySelector<HTMLElement>(`[popovertarget="${panel.id}"]`);
  if (!anchor) return;
  // The panel has a size only after this event, but before the next paint
  requestAnimationFrame(() => {
    if (!panel.matches(":popover-open")) return;
    panels.set(panel, anchor);
    place(panel, anchor);
    if (panel.getAttribute("role") !== "menu") return;
    // Opened with the keyboard: go to the first item. With a mouse, only make
    // the arrow keys work.
    const first = anchor.matches(":focus-visible")
      ? panel.querySelector<HTMLElement>(ITEM)
      : null;
    if (!first) panel.tabIndex = -1;
    (first ?? panel).focus({ preventScroll: true });
  });
}

function onMenuKey(event: KeyboardEvent) {
  const { key } = event;
  const menu = target(event, '[role="menu"][popover]');
  if (!menu) {
    const trigger = target(event, '[aria-haspopup="menu"][popovertarget]');
    if (trigger && key === "ArrowDown") {
      event.preventDefault();
      trigger.click();
    }
    return;
  }
  if (key === "Tab") {
    menu.hidePopover();
    return;
  }
  const items = [...menu.querySelectorAll<HTMLElement>(ITEM)];
  const active = document.activeElement;
  let next = step(items, active, key, "ArrowDown", "ArrowUp");
  if (!next && /^\S$/.test(key) && !event.ctrlKey && !event.metaKey) {
    const after = items.indexOf(active as HTMLElement) + 1;
    next = [...items.slice(after), ...items.slice(0, after)].find((item) =>
      item.textContent!.trim().toLowerCase().startsWith(key.toLowerCase()),
    );
  }
  if (!next) return;
  event.preventDefault();
  next.focus();
}

// Tabs ----------------------------------------------------------------------

const TAB = '[data-sora-tabs] [role="tab"]';

const tabsIn = (tab: Element) => [
  ...tab
    .closest('[role="tablist"]')!
    .querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'),
];

function selectTab(selected: HTMLElement) {
  for (const tab of tabsIn(selected)) {
    const isSelected = tab === selected;
    tab.setAttribute("aria-selected", String(isSelected));
    tab.classList.toggle("sora-tabs__trigger--active", isSelected);
    tab.tabIndex = isSelected ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute("aria-controls")!);
    if (panel) panel.hidden = !isSelected;
  }
}

function onTabKey(event: KeyboardEvent) {
  const tab = target(event, TAB);
  if (!tab) return;
  const isVertical =
    tab.closest('[role="tablist"]')!.getAttribute("aria-orientation") ===
    "vertical";
  const [previous, next] = isVertical
    ? ["ArrowUp", "ArrowDown"]
    : isRtl(tab)
      ? ["ArrowRight", "ArrowLeft"]
      : ["ArrowLeft", "ArrowRight"];
  const found = step(tabsIn(tab), tab, event.key, next!, previous!);
  if (!found) return;
  event.preventDefault();
  found.focus();
  selectTab(found);
}

// ---------------------------------------------------------------------------

function start() {
  if (!("commandForElement" in HTMLButtonElement.prototype))
    document.addEventListener("click", runCommand);
  if (!("closedBy" in HTMLDialogElement.prototype))
    document.addEventListener("pointerdown", closeOnBackdrop);

  document.addEventListener("click", (event) => {
    const tab = target(event, TAB);
    if (tab) selectTab(tab);
    if (target(event, ITEM))
      target(event, '[role="menu"][popover]')?.hidePopover();
  });
  document.addEventListener("keydown", (event) => {
    onMenuKey(event);
    onTabKey(event);
  });
  // Toggle events do not bubble
  document.addEventListener("beforetoggle", onToggle, true);
  window.addEventListener("scroll", placeAll, { capture: true, passive: true });
  window.addEventListener("resize", placeAll);
}

// Pages that swap their body can run this script again
const page = globalThis as { __soraHtml?: boolean };
if (typeof document !== "undefined" && !page.__soraHtml) {
  page.__soraHtml = true;
  start();
}

export {};
