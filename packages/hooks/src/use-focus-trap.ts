import { useEffect, useRef } from "react";
import { isInLayerAbove } from "./use-dismissable-layer";

const FOCUSABLE_SELECTORS = [
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "a[href]",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export interface UseFocusTrapOptions {
  returnFocusOnDeactivate?: boolean;
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  /**
   * Gets the focus on close when nothing had it before, e.g. the trigger:
   * Safari does not focus a button that is clicked.
   */
  returnFocusRef?: React.RefObject<HTMLElement | null> | undefined;
}

/**
 * Hook to trap focus within a container element.
 * Handles Tab key cycling and returns focus to previously active element upon deactivation.
 */
export function useFocusTrap(
  active: boolean,
  options: UseFocusTrapOptions = {},
) {
  const containerRef = useRef<HTMLElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;

    if (typeof document !== "undefined") {
      previousActiveElementRef.current =
        document.activeElement as HTMLElement | null;
    }

    // Read the container when it is needed, not now: content inside a Portal
    // mounts one render after this effect has run.
    // Focus initial element or first focusable
    const focusTimer = setTimeout(() => {
      const container = containerRef.current;
      // Leave focus alone when something inside already has it (e.g. autoFocus)
      if (!container || container.contains(document.activeElement)) return;
      if (options.initialFocusRef?.current) {
        options.initialFocusRef.current.focus();
      } else {
        const focusable = Array.from(
          container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS),
        );
        focusable[0]?.focus();
      }
    }, 10);

    function handleKeyDown(e: KeyboardEvent) {
      const container = containerRef.current;
      if (e.key !== "Tab" || !container || e.defaultPrevented) return;
      // A menu or dialog opened from here is in charge while it has the focus
      const active = document.activeElement;
      if (!container.contains(active) && isInLayerAbove(container, active)) {
        return;
      }

      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS),
      );
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (
          document.activeElement === first ||
          !container.contains(document.activeElement)
        ) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (
          document.activeElement === last ||
          !container.contains(document.activeElement)
        ) {
          e.preventDefault();
          first?.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      if (options.returnFocusOnDeactivate === false) return;
      const previous = previousActiveElementRef.current;
      if (previous && previous !== document.body && previous.isConnected) {
        previous.focus?.();
      } else {
        options.returnFocusRef?.current?.focus();
      }
    };
  }, [
    active,
    options.returnFocusOnDeactivate,
    options.initialFocusRef,
    options.returnFocusRef,
  ]);

  return containerRef;
}
