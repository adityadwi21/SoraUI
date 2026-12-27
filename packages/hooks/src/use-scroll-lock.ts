import { useEffect } from "react";

let locks = 0;
let originalOverflow = "";

/**
 * Stops the page behind an overlay from scrolling while active. Locks are
 * counted, so overlays may close in any order.
 */
export function useScrollLock(active: boolean = true) {
  useEffect(() => {
    if (!active) return;
    if (locks++ === 0) {
      originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    return () => {
      if (--locks === 0) document.body.style.overflow = originalOverflow;
    };
  }, [active]);
}
