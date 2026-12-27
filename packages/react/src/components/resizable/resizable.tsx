import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { GripVertical } from "../../utils/icons";
import { useDirection } from "@soraui/hooks";
import { chain } from "../../utils/events";
import { cx } from "../../utils/part";
import type {
  ResizableHandleProps,
  ResizablePanelGroupProps,
  ResizablePanelProps,
} from "./resizable.types";

interface ResizableContextValue {
  isHorizontal: boolean;
  onLayoutChange: ((sizes: number[]) => void) | undefined;
}

const ResizableContext = createContext<ResizableContextValue | null>(null);

export const ResizablePanelGroup = forwardRef<
  HTMLDivElement,
  ResizablePanelGroupProps
>(
  (
    { orientation = "horizontal", onLayoutChange, className, ...props },
    ref,
  ) => (
    <ResizableContext.Provider
      value={{ isHorizontal: orientation === "horizontal", onLayoutChange }}
    >
      <div
        ref={ref}
        className={cx(
          "sora-resizable",
          `sora-resizable--${orientation}`,
          className,
        )}
        {...props}
      />
    </ResizableContext.Provider>
  ),
);
ResizablePanelGroup.displayName = "ResizablePanelGroup";

/** The size is the flex-grow of the element, which a handle then changes. */
export const ResizablePanel = forwardRef<HTMLDivElement, ResizablePanelProps>(
  (
    {
      defaultSize = 50,
      minSize = 10,
      maxSize = 100,
      className,
      style,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-min={minSize}
      data-max={maxSize}
      className={cx("sora-resizable__panel", className)}
      style={{ ...style, flexGrow: defaultSize }}
      {...props}
    />
  ),
);
ResizablePanel.displayName = "ResizablePanel";

const sizeOf = (panel: Element) =>
  Number((panel as HTMLElement).style.flexGrow);
const isPanel = (el: Element) => el.classList.contains("sora-resizable__panel");

export const ResizableHandle = forwardRef<HTMLDivElement, ResizableHandleProps>(
  (
    {
      withHandle = false,
      disabled = false,
      className,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const group = useContext(ResizableContext);
    if (!group)
      throw new Error("ResizableHandle must be inside ResizablePanelGroup");
    const { isHorizontal } = group;

    const { isRtl } = useDirection();
    const handleRef = useRef<HTMLDivElement | null>(null);
    const drag = useRef<{ start: number; size: number } | null>(null);
    const [range, setRange] = useState({ now: 50, min: 0, max: 100 });

    const getPair = () => {
      const before = handleRef.current?.previousElementSibling;
      const after = handleRef.current?.nextElementSibling;
      return before && after && isPanel(before) && isPanel(after)
        ? ([before, after] as [HTMLElement, HTMLElement])
        : null;
    };

    /** How far the panel before the handle can go, given both panels. */
    const getRange = ([before, after]: [HTMLElement, HTMLElement]) => {
      const total = sizeOf(before) + sizeOf(after);
      return {
        now: sizeOf(before),
        min: Math.max(
          Number(before.dataset.min),
          total - Number(after.dataset.max),
        ),
        max: Math.min(
          Number(before.dataset.max),
          total - Number(after.dataset.min),
        ),
        total,
      };
    };

    useEffect(() => {
      const pair = getPair();
      if (pair) setRange(getRange(pair));
    }, []);

    const resizeTo = (size: number) => {
      const pair = getPair();
      if (!pair) return;
      const { min, max, now, total } = getRange(pair);
      const next = Math.min(max, Math.max(min, size));
      if (next === now) return;
      pair[0].style.flexGrow = String(next);
      pair[1].style.flexGrow = String(total - next);
      setRange({ now: next, min, max });
      const panels = [...handleRef.current!.parentElement!.children];
      group.onLayoutChange?.(panels.filter(isPanel).map(sizeOf));
    };

    const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
      const pair = getPair();
      if (disabled || !pair || e.button > 0) return;
      e.currentTarget.setPointerCapture?.(e.pointerId);
      drag.current = {
        start: isHorizontal ? e.clientX : e.clientY,
        size: sizeOf(pair[0]),
      };
    };

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
      const pair = drag.current && getPair();
      if (!drag.current || !pair) return;
      const [a, b] = pair.map((panel) =>
        isHorizontal ? panel.offsetWidth : panel.offsetHeight,
      ) as [number, number];
      const { total } = getRange(pair);
      let moved = (isHorizontal ? e.clientX : e.clientY) - drag.current.start;
      if (isHorizontal && isRtl(e.currentTarget)) moved = -moved;
      resizeTo(drag.current.size + (moved / (a + b || 1)) * total);
    };

    const endDrag = () => {
      drag.current = null;
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      const pair = getPair();
      if (disabled || !pair) return;
      const { now, min, max } = getRange(pair);
      const forward = isRtl(e.currentTarget) ? "ArrowLeft" : "ArrowRight";
      const back = isRtl(e.currentTarget) ? "ArrowRight" : "ArrowLeft";
      const step = e.shiftKey ? 10 : 2;
      if (e.key === (isHorizontal ? forward : "ArrowDown"))
        resizeTo(now + step);
      else if (e.key === (isHorizontal ? back : "ArrowUp"))
        resizeTo(now - step);
      else if (e.key === "Home") resizeTo(min);
      else if (e.key === "End") resizeTo(max);
      else return;
      e.preventDefault();
    };

    return (
      <div
        ref={(el) => {
          handleRef.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        }}
        role="separator"
        tabIndex={disabled ? undefined : 0}
        aria-label="Resize panels"
        aria-orientation={isHorizontal ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(range.now)}
        aria-valuemin={Math.round(range.min)}
        aria-valuemax={Math.round(range.max)}
        aria-disabled={disabled || undefined}
        onPointerDown={chain(onPointerDown, handlePointerDown)}
        onPointerMove={chain(onPointerMove, handlePointerMove)}
        onPointerUp={chain(onPointerUp, endDrag)}
        onPointerCancel={chain(onPointerCancel, endDrag)}
        onKeyDown={chain(onKeyDown, handleKeyDown)}
        className={cx("sora-resizable__handle", className)}
        {...props}
      >
        {withHandle && (
          <span className="sora-resizable__grip" aria-hidden="true">
            <GripVertical size={10} />
          </span>
        )}
      </div>
    );
  },
);
ResizableHandle.displayName = "ResizableHandle";
