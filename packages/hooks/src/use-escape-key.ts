import { useEffect, useRef } from "react";

type EscapeHandler = (event: KeyboardEvent) => void;

// Open layers, most recent last. Only the top one reacts, so Escape in a Select
// inside a Dialog closes the Select and leaves the Dialog open.
const layers: { current: EscapeHandler }[] = [];

function handleKeyDown(event: KeyboardEvent) {
  // Already used by the focused element, e.g. to close a Combobox list
  if (event.defaultPrevented) return;
  if (event.key === "Escape") layers[layers.length - 1]?.current(event);
}

/**
 * Hook to listen for Escape key presses when active.
 * With several active at once, only the most recently activated one is called.
 */
export function useEscapeKey(handler: EscapeHandler, active: boolean = true) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    if (!active || typeof document === "undefined") return;

    if (layers.length === 0) {
      document.addEventListener("keydown", handleKeyDown);
    }
    layers.push(handlerRef);

    return () => {
      layers.splice(layers.indexOf(handlerRef), 1);
      if (layers.length === 0) {
        document.removeEventListener("keydown", handleKeyDown);
      }
    };
  }, [active]);
}
