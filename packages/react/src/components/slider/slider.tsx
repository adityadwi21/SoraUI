import {
  forwardRef,
  useState,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  type RefAttributes,
} from "react";
import { useDirection } from "@soraui/hooks";
import { chain } from "../../utils/events";
import { roundToPrecisionOf } from "../../utils/number";
import { cx } from "../../utils/part";
import type { SliderProps } from "./slider.types";

const SliderBase = forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      value: controlledValue,
      defaultValue = 0,
      min = 0,
      max = 100,
      step = 1,
      onValueChange,
      orientation = "horizontal",
      thumbLabels,
      disabled = false,
      className,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledValue, setUncontrolledValue] = useState<
      number | number[]
    >(defaultValue);
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : uncontrolledValue;
    const values = Array.isArray(value) ? value : [value];
    const isVertical = orientation === "vertical";

    const trackRef = useRef<HTMLDivElement | null>(null);
    const thumbRefs = useRef<(HTMLDivElement | null)[]>([]);
    /** Which thumb is being dragged. */
    const dragging = useRef<number | null>(null);
    const { isRtl, resolveArrowKey } = useDirection();

    const updateValue = (index: number, newVal: number) => {
      const snapped = min + Math.round((newVal - min) / step) * step;
      // A thumb stops at its neighbors
      const clamped = Math.min(
        values[index + 1] ?? max,
        Math.max(
          values[index - 1] ?? min,
          roundToPrecisionOf(snapped, min, step),
        ),
      );
      if (clamped === values[index]) return;
      const next = Array.isArray(value)
        ? values.map((old, i) => (i === index ? clamped : old))
        : clamped;
      if (!isControlled) setUncontrolledValue(next);
      (onValueChange as ((value: number | number[]) => void) | undefined)?.(
        next,
      );
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>, index: number) => {
      if (disabled) return;
      const current = values[index]!;
      const direction = resolveArrowKey(e);
      if (direction === "next" || e.key === "ArrowUp") {
        e.preventDefault();
        updateValue(index, current + step);
      } else if (direction === "prev" || e.key === "ArrowDown") {
        e.preventDefault();
        updateValue(index, current - step);
      } else if (e.key === "PageUp") {
        e.preventDefault();
        updateValue(index, current + step * 10);
      } else if (e.key === "PageDown") {
        e.preventDefault();
        updateValue(index, current - step * 10);
      } else if (e.key === "Home") {
        e.preventDefault();
        updateValue(index, min);
      } else if (e.key === "End") {
        e.preventDefault();
        updateValue(index, max);
      }
    };

    const valueAt = (e: PointerEvent) => {
      const track = trackRef.current;
      const rect = track?.getBoundingClientRect();
      const size = isVertical ? rect?.height : rect?.width;
      if (!rect || !size) return undefined;
      let pct = isVertical
        ? (rect.bottom - e.clientY) / size
        : (e.clientX - rect.left) / size;
      if (!isVertical && isRtl(track)) pct = 1 - pct;
      return min + Math.max(0, Math.min(1, pct)) * (max - min);
    };

    const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
      if (disabled || e.button > 0) return;
      // Keeps the drag going when the pointer leaves the slider
      e.currentTarget.setPointerCapture?.(e.pointerId);
      // Stops the press from selecting text or moving the focus elsewhere
      e.preventDefault();
      const target = valueAt(e) ?? values[0]!;
      let nearest = 0;
      values.forEach((v, i) => {
        const gain = Math.abs(values[nearest]! - target) - Math.abs(v - target);
        // Of two thumbs in the same place, the one that can move there
        if (gain > 0 || (gain === 0 && target > v)) nearest = i;
      });
      dragging.current = nearest;
      thumbRefs.current[nearest]?.focus({ preventScroll: true });
      updateValue(nearest, target);
    };

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
      const target = dragging.current === null ? undefined : valueAt(e);
      if (target !== undefined) updateValue(dragging.current!, target);
    };

    const endDrag = () => {
      dragging.current = null;
    };

    const percentOf = (v: number) =>
      Math.max(0, Math.min(100, ((v - min) / (max - min || 1)) * 100));
    const start = values.length > 1 ? percentOf(values[0]!) : 0;
    const end = percentOf(values[values.length - 1]!);
    const [edge, size] = isVertical
      ? (["bottom", "height"] as const)
      : (["insetInlineStart", "width"] as const);

    return (
      <div
        ref={ref}
        className={cx(
          "sora-slider",
          isVertical && "sora-slider--vertical",
          disabled && "sora-slider--disabled",
          className,
        )}
        onPointerDown={chain(onPointerDown, handlePointerDown)}
        onPointerMove={chain(onPointerMove, handlePointerMove)}
        onPointerUp={chain(onPointerUp, endDrag)}
        onPointerCancel={chain(onPointerCancel, endDrag)}
        {...props}
      >
        <div ref={trackRef} className="sora-slider__track">
          <div
            className="sora-slider__range"
            style={{ [edge]: `${start}%`, [size]: `${end - start}%` }}
          />
        </div>
        {values.map((v, index) => (
          <div
            key={index}
            ref={(el) => {
              thumbRefs.current[index] = el;
            }}
            role="slider"
            tabIndex={disabled ? undefined : 0}
            aria-valuenow={v}
            aria-valuemin={values[index - 1] ?? min}
            aria-valuemax={values[index + 1] ?? max}
            aria-orientation={orientation}
            aria-disabled={disabled || undefined}
            aria-label={thumbLabels?.[index] ?? props["aria-label"]}
            aria-labelledby={props["aria-labelledby"]}
            aria-describedby={props["aria-describedby"]}
            onKeyDown={(e) => handleKeyDown(e, index)}
            style={{ [edge]: `${percentOf(v)}%` }}
            className="sora-slider__thumb"
          />
        ))}
      </div>
    );
  },
);

SliderBase.displayName = "Slider";

export const Slider = SliderBase as unknown as {
  <Value extends number | number[] = number>(
    props: SliderProps<Value> & RefAttributes<HTMLDivElement>,
  ): ReactElement | null;
  displayName?: string;
};
