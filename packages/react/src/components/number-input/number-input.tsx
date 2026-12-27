import {
  forwardRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { ChevronUp, ChevronDown } from "../../utils/icons";
import { roundToPrecisionOf } from "../../utils/number";
import type { NumberInputProps } from "./number-input.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      value: controlledValue,
      defaultValue = 0,
      min = -Infinity,
      max = Infinity,
      step = 1,
      onValueChange,
      disabled = false,
      className,
      onBlur,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : uncontrolledValue;

    // Raw text while the user is typing. Clamping every keystroke would make
    // "55" impossible to type when min is 10.
    const [draft, setDraft] = useState<string | null>(null);

    const update = (newVal: number) => {
      const clamped = Math.min(max, Math.max(min, newVal));
      setDraft(null);
      if (!isControlled) setUncontrolledValue(clamped);
      onValueChange?.(clamped);
    };

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
      const parsed = parseFloat(e.target.value);
      if (parsed >= min && parsed <= max) update(parsed);
      setDraft(e.target.value);
    };

    const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
      if (draft !== null) {
        const parsed = parseFloat(draft);
        if (parsed < min || parsed > max) update(parsed);
        else setDraft(null);
      }
      onBlur?.(e);
    };

    const stepBy = (delta: number) =>
      update(roundToPrecisionOf(value + delta, value, delta));

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        stepBy(step);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        stepBy(-step);
      }
      onKeyDown?.(e);
    };

    return (
      <div
        className={cx(
          "sora-number-input",
          disabled && "sora-number-input--disabled",
          className,
        )}
      >
        <input
          ref={ref}
          type="number"
          value={draft ?? value}
          min={Number.isFinite(min) ? min : undefined}
          max={Number.isFinite(max) ? max : undefined}
          step={step}
          disabled={disabled}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          className="sora-number-input__input"
          {...props}
        />
        <div className="sora-number-input__steppers">
          <button
            type="button"
            disabled={disabled || value >= max}
            aria-label="Increment value"
            onClick={() => stepBy(step)}
            className="sora-number-input__btn"
          >
            <ChevronUp size={11} aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={disabled || value <= min}
            aria-label="Decrement value"
            onClick={() => stepBy(-step)}
            className="sora-number-input__btn"
          >
            <ChevronDown size={11} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  },
);
NumberInput.displayName = "NumberInput";
