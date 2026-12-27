import { useEffect, useRef, type KeyboardEvent } from "react";

const TABBABLE = [
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "a[href]",
  "[tabindex]",
]
  .map((selector) => `${selector}:not([tabindex="-1"])`)
  .join(",");

export function getTabbable(container: HTMLElement | null): HTMLElement[] {
  return Array.from(container?.querySelectorAll<HTMLElement>(TABBABLE) ?? []);
}

/**
 * Runs once when it mounts. Placed inside a Portal, that is the moment its
 * content exists, which is a render later than the effects of the parent.
 */
export function OnMount({ run }: { run: () => void }) {
  const onMount = useRef(run);
  useEffect(() => {
    onMount.current();
  }, []);
  return null;
}

/** Keeps the keyboard position when content that has the focus is closed. */
export function returnFocus(
  content: HTMLElement | null,
  trigger: HTMLElement | null,
) {
  if (content?.contains(document.activeElement)) {
    trigger?.focus({ preventScroll: true });
  }
}

/**
 * Tab order for content that sits in a portal but belongs after its trigger:
 * leaving at either end continues from the trigger.
 */
export function handleEdgeTab(
  e: KeyboardEvent<HTMLElement>,
  trigger: HTMLElement | null,
  close: () => void,
) {
  if (e.key !== "Tab" || e.defaultPrevented) return;
  const content = e.currentTarget;
  const active = document.activeElement;
  // Events also arrive from nested portals, which handle their own edges
  if (!content.contains(active)) return;
  const items = getTabbable(content);

  if (e.shiftKey) {
    if (active !== content && active !== items[0]) return;
    e.preventDefault();
    trigger?.focus();
  } else {
    if (items.length > 0 && active !== items[items.length - 1]) return;
    // The browser moves on from the trigger to the element after it
    trigger?.focus();
    close();
  }
}
