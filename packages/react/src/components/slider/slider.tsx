import {
  forwardRef,
  useState,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useDirection } from "@soraui/hooks";
import { chain } from "../../utils/events";
import { roundToPrecisionOf } from "../../utils/number";
import type { SliderProps } from "./slider.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      value: controlledValue,
      defaultValue = 0,
      min = 0,
      max = 100,
      step = 1,
      onValueChange,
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
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : uncontrolledValue;

    const trackRef = useRef<HTMLDivElement | null>(null);
    const thumbRef = useRef<HTMLDivElement | null>(null);
    const isDragging = useRef(false);
    const { isRtl, resolveArrowKey } = useDirection();

    const updateValue = (newVal: number) => {
      const snapped = min + Math.round((newVal - min) / step) * step;
      const clamped = Math.min(
        max,
        Math.max(min, roundToPrecisionOf(snapped, min, step)),
      );
      if (clamped === value) return;
      if (!isControlled) setUncontrolledValue(clamped);
      onValueChange?.(clamped);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      const direction = resolveArrowKey(e);
      if (direction === "next" || e.key === "ArrowUp") {
        e.preventDefault();
        updateValue(value + step);
      } else if (direction === "prev" || e.key === "ArrowDown") {
        e.preventDefault();
        updateValue(value - step);
      } else if (e.key === "PageUp") {
        e.preventDefault();
        updateValue(value + step * 10);
      } else if (e.key === "PageDown") {
        e.preventDefault();
        updateValue(value - step * 10);
      } else if (e.key === "Home") {
        e.preventDefault();
        updateValue(min);
      } else if (e.key === "End") {
        e.preventDefault();
        updateValue(max);
      }
    };

    const moveTo = (clientX: number) => {
      const track = trackRef.current;
      const rect = track?.getBoundingClientRect();
      if (!rect?.width) return;
      const fromLeft = (clientX - rect.left) / rect.width;
      const pct = isRtl(track) ? 1 - fromLeft : fromLeft;
      updateValue(min + Math.max(0, Math.min(1, pct)) * (max - min));
    };

    const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
      if (disabled || e.button > 0) return;
      isDragging.current = true;
      // Keeps the drag going when the pointer leaves the slider
      e.currentTarget.setPointerCapture?.(e.pointerId);
      // Stops the press from selecting text or moving the focus elsewhere
      e.preventDefault();
      thumbRef.current?.focus({ preventScroll: true });
      moveTo(e.clientX);
    };

    const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
      if (isDragging.current) moveTo(e.clientX);
    };

    const endDrag = () => {
      isDragging.current = false;
    };

    const percentage = Math.max(
      0,
      Math.min(100, ((value - min) / (max - min || 1)) * 100),
    );

    return (
      <div
        ref={ref}
        className={cx(
          "sora-slider",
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
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div
          ref={thumbRef}
          role="slider"
          tabIndex={disabled ? undefined : 0}
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-disabled={disabled || undefined}
          aria-label={props["aria-label"]}
          aria-labelledby={props["aria-labelledby"]}
          aria-describedby={props["aria-describedby"]}
          onKeyDown={handleKeyDown}
          style={{ insetInlineStart: `${percentage}%` }}
          className="sora-slider__thumb"
        />
      </div>
    );
  },
);

Slider.displayName = "Slider";
