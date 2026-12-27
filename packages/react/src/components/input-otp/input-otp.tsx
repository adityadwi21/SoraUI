import {
  Fragment,
  forwardRef,
  useState,
  useRef,
  type ChangeEvent,
  type KeyboardEvent,
  type ClipboardEvent,
} from "react";
import type { InputOTPProps } from "./input-otp.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export const InputOTP = forwardRef<HTMLDivElement, InputOTPProps>(
  (
    {
      length = 6,
      characters,
      groupSize,
      value: controlledValue,
      defaultValue = "",
      onValueChange,
      disabled = false,
      autoFocus = false,
      className,
      "aria-invalid": invalid,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const isControlled = controlledValue !== undefined;
    const rawVal = isControlled ? controlledValue : uncontrolledValue;
    const digits = rawVal.split("").slice(0, length);
    while (digits.length < length) digits.push("");

    const clean = (text: string) =>
      characters === "numeric"
        ? text.replace(/\D/g, "")
        : characters === "alphanumeric"
          ? text.replace(/[^a-z0-9]/gi, "")
          : text.replace(/\s/g, "");

    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const updateDigits = (newDigits: string[]) => {
      const code = newDigits.join("");
      if (!isControlled) setUncontrolledValue(code);
      onValueChange?.(code);
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>, idx: number) => {
      let text = clean(e.target.value);
      // A character that is not allowed leaves the slot as it was
      if (!text && e.target.value) return;
      const previous = digits[idx]!;
      // One character typed next to the old one replaces it
      if (previous && text.length === 2) text = text.replace(previous, "");
      if (text.length > 1) {
        // A code filled in at once, e.g. from an SMS on iOS and Android
        fillFrom(idx, text);
        return;
      }
      const next = [...digits];
      next[idx] = text;
      updateDigits(next);
      if (text && idx < length - 1) {
        inputRefs.current[idx + 1]?.focus();
      }
    };

    const fillFrom = (idx: number, text: string) => {
      const next = [...digits];
      const chars = text.slice(0, length - idx).split("");
      next.splice(idx, chars.length, ...chars);
      updateDigits(next);
      inputRefs.current[Math.min(length - 1, idx + chars.length)]?.focus();
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, idx: number) => {
      if (e.key === "Backspace") {
        if (!digits[idx] && idx > 0) {
          e.preventDefault();
          const next = [...digits];
          next[idx - 1] = "";
          updateDigits(next);
          inputRefs.current[idx - 1]?.focus();
        }
      } else if (e.key === "ArrowLeft" && idx > 0) {
        e.preventDefault();
        inputRefs.current[idx - 1]?.focus();
      } else if (e.key === "ArrowRight" && idx < length - 1) {
        e.preventDefault();
        inputRefs.current[idx + 1]?.focus();
      }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = clean(e.clipboardData.getData("text")).slice(0, length);
      const next = pasted.split("");
      while (next.length < length) next.push("");
      updateDigits(next);
      const targetIdx = Math.min(length - 1, pasted.length);
      inputRefs.current[targetIdx]?.focus();
    };

    return (
      <div
        ref={ref}
        role="group"
        aria-label="One-time password input"
        className={cx("sora-input-otp", className)}
        {...props}
      >
        {digits.map((digit, i) => (
          <Fragment key={i}>
            {!!groupSize && i > 0 && i % groupSize === 0 && (
              <span className="sora-input-otp__separator" aria-hidden="true" />
            )}
            <input
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
              type="text"
              inputMode={characters === "alphanumeric" ? "text" : "numeric"}
              pattern={characters === "alphanumeric" ? undefined : "[0-9]*"}
              aria-invalid={invalid}
              autoComplete={i === 0 ? "one-time-code" : "off"}
              value={digit}
              disabled={disabled}
              autoFocus={autoFocus && i === 0}
              aria-label={`Digit ${i + 1} of ${length}`}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              onPaste={handlePaste}
              className="sora-input-otp__slot"
            />
          </Fragment>
        ))}
      </div>
    );
  },
);
InputOTP.displayName = "InputOTP";
