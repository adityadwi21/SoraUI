import { forwardRef, useId } from "react";
import type { InputProps } from "./input.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = "md",
      error = false,
      errorMessage,
      className,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) => {
    const messageId = useId();
    const invalid = error || !!errorMessage;
    const input = (
      <input
        ref={ref}
        className={cx(
          "sora-input",
          "sora-input--" + size,
          invalid && "sora-input--error",
          className,
        )}
        aria-invalid={invalid || undefined}
        aria-describedby={
          cx(describedBy, errorMessage && messageId) || undefined
        }
        {...props}
      />
    );
    if (!errorMessage) return input;
    return (
      <>
        {input}
        <p id={messageId} className="sora-input__message">
          {errorMessage}
        </p>
      </>
    );
  },
);
Input.displayName = "Input";
export { Input };
export type { InputProps };
