import {
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
  type RefObject,
  type CSSProperties,
} from "react";

export type Placement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

export interface UsePositioningOptions {
  placement?: Placement;
  offset?: number;
  flip?: boolean;
  enabled?: boolean;
  matchWidth?: boolean;
}

export interface PositionResult {
  style: CSSProperties;
  actualPlacement: Placement;
}

const MARGIN = 8;
/** A panel is never squeezed below this height; it may cover the anchor then */
const MIN_HEIGHT = 120;

const OPPOSITE = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
} as const;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function getAncestors(el: Element): Element[] {
  const ancestors: Element[] = [];
  for (let node = el.parentElement; node; node = node.parentElement) {
    ancestors.push(node);
  }
  return ancestors;
}

/** Whether the anchor is scrolled out of the viewport or a scroll container */
function isAnchorHidden(anchor: Element, rect: DOMRect): boolean {
  // Elements have no size without layout, such as in jsdom
  if (!rect.width && !rect.height && !rect.top && !rect.left) return false;
  const isOutside = (area: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  }) =>
    rect.bottom < area.top ||
    rect.top > area.bottom ||
    rect.right < area.left ||
    rect.left > area.right;

  const { innerHeight: bottom, innerWidth: right } = window;
  if (isOutside({ top: 0, left: 0, bottom, right })) return true;
  if (getComputedStyle(anchor).position === "fixed") return false;
  for (const node of getAncestors(anchor)) {
    // The viewport scrolls the body and the root, which do not clip
    if (node === document.body) return false;
    const { overflow, position } = getComputedStyle(node);
    if (/auto|scroll|hidden|clip/.test(overflow)) {
      if (isOutside(node.getBoundingClientRect())) return true;
    }
    if (position === "fixed") return false;
  }
  return false;
}

/**
 * Places a panel next to its anchor and keeps it there while the page scrolls
 * or changes. Moves to the opposite side when that has more room, stays inside
 * the viewport, and sets `--sora-available-height` on the panel, so that CSS
 * can let long content scroll.
 */
export function usePositioning(
  anchorRef: RefObject<HTMLElement | null>,
  floatingRef: RefObject<HTMLElement | null>,
  options: UsePositioningOptions = {},
): PositionResult {
  const {
    placement = "bottom-start",
    offset = 4,
    flip = true,
    enabled = true,
  } = options;

  const [position, setPosition] = useState<PositionResult>(() => {
    if (typeof window !== "undefined" && anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      return {
        style: {
          position: "fixed",
          top: `${Math.round(rect.bottom + offset)}px`,
          left: `${Math.round(rect.left)}px`,
          zIndex: 9999,
          visibility: "visible",
          opacity: 1,
          minWidth: `${Math.max(160, Math.round(rect.width))}px`,
        },
        actualPlacement: placement,
      };
    }
    return {
      style: {
        position: "fixed",
        top: "-9999px",
        left: "-9999px",
        zIndex: 9999,
        visibility: "hidden",
        opacity: 0,
      },
      actualPlacement: placement,
    };
  });

  const updatePosition = useCallback(() => {
    if (!enabled || !anchorRef.current) return;
    if (typeof window === "undefined") return;

    const anchorRect = anchorRef.current.getBoundingClientRect();
    const floatingEl = floatingRef.current;
    let floatingRect: { width: number; height: number } = floatingEl
      ? floatingEl.getBoundingClientRect()
      : { width: anchorRect.width, height: 160 };

    const viewportWidth =
      window.innerWidth || document.documentElement.clientWidth || 1024;
    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight || 768;

    if (isAnchorHidden(anchorRef.current, anchorRect)) {
      setPosition((prev) => ({
        ...prev,
        style: {
          ...prev.style,
          visibility: "hidden",
          opacity: 0,
          pointerEvents: "none",
        },
      }));
      return;
    }

    const [side, align] = placement.split("-") as [
      "top" | "bottom" | "left" | "right",
      "start" | "end" | undefined,
    ];
    const room = {
      top: anchorRect.top - offset - MARGIN,
      bottom: viewportHeight - anchorRect.bottom - offset - MARGIN,
      left: anchorRect.left - offset - MARGIN,
      right: viewportWidth - anchorRect.right - offset - MARGIN,
    };
    const isVertical = side === "top" || side === "bottom";
    // The full height of the content, also while the panel is limited
    const needed = isVertical
      ? Math.max(floatingRect.height, floatingEl?.scrollHeight ?? 0)
      : floatingRect.width;
    const opposite = OPPOSITE[side];
    const actualSide =
      flip && room[side] < needed && room[opposite] > room[side]
        ? opposite
        : side;

    if (floatingEl) {
      const available = isVertical
        ? Math.max(MIN_HEIGHT, room[actualSide])
        : viewportHeight - 2 * MARGIN;
      floatingEl.style.setProperty(
        "--sora-available-height",
        `${Math.floor(available)}px`,
      );
      floatingRect = floatingEl.getBoundingClientRect();
    }

    // Along the other axis: the start, end or middle of the anchor
    const alignTo = (start: number, end: number, size: number) =>
      align === "start"
        ? start
        : align === "end"
          ? end - size
          : (start + end - size) / 2;
    const { width, height } = floatingRect;

    let top = isVertical
      ? actualSide === "bottom"
        ? anchorRect.bottom + offset
        : anchorRect.top - height - offset
      : alignTo(anchorRect.top, anchorRect.bottom, height);
    let left = isVertical
      ? alignTo(anchorRect.left, anchorRect.right, width)
      : actualSide === "right"
        ? anchorRect.right + offset
        : anchorRect.left - width - offset;

    // Boundary constraint within viewport only when anchor is visible
    top = Math.max(MARGIN, Math.min(top, viewportHeight - height - MARGIN));
    left = Math.max(MARGIN, Math.min(left, viewportWidth - width - MARGIN));

    const finalPlacement = (
      align ? `${actualSide}-${align}` : actualSide
    ) as Placement;

    setPosition({
      style: {
        position: "fixed",
        top: `${Math.round(top)}px`,
        left: `${Math.round(left)}px`,
        zIndex: 9999,
        visibility: "visible",
        opacity: 1,
        pointerEvents: "auto",
        minWidth: `${Math.max(160, Math.round(anchorRect.width))}px`,
      },
      actualPlacement: finalPlacement,
    });
  }, [anchorRef, floatingRef, placement, offset, flip, enabled]);

  useIsomorphicLayoutEffect(() => {
    if (!enabled) return;

    // Run immediately and in the next frame to catch post-mount ref assignment
    updatePosition();
    let ro: ResizeObserver | null = null;
    let attempts = 0;
    let raf1 = 0;
    const attach = () => {
      updatePosition();
      if (!floatingRef.current) {
        // Portal content mounts a render later, which can take several frames
        if (attempts++ < 60) raf1 = requestAnimationFrame(attach);
        return;
      }
      if (typeof ResizeObserver !== "undefined") {
        ro = new ResizeObserver(() => updatePosition());
        ro.observe(floatingRef.current);
        // Content that appears next to the anchor resizes one of its ancestors
        if (anchorRef.current) {
          ro.observe(anchorRef.current);
          for (const node of getAncestors(anchorRef.current)) ro.observe(node);
        }
      }
    };
    raf1 = requestAnimationFrame(attach);
    const raf2 = requestAnimationFrame(() => {
      requestAnimationFrame(updatePosition);
    });

    const handleScrollOrResize = () => {
      updatePosition();
    };

    window.addEventListener("resize", handleScrollOrResize, { passive: true });
    window.addEventListener("scroll", handleScrollOrResize, {
      passive: true,
      capture: true,
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (ro) ro.disconnect();
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("scroll", handleScrollOrResize, {
        capture: true,
      });
    };
  }, [enabled, updatePosition, anchorRef, floatingRef]);

  return position;
}
