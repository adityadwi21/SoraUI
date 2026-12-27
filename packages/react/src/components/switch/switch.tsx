import { forwardRef, useState } from "react";
import { chain } from "../../utils/events";
import type { SwitchProps } from "./switch.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      size = "md",
      checked: controlledChecked,
      defaultChecked = false,
      onCheckedChange,
      disabled = false,
      className,
      onClick,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledChecked, setUncontrolledChecked] =
      useState(defaultChecked);
    const isControlled = controlledChecked !== undefined;
    const isChecked = isControlled ? controlledChecked : uncontrolledChecked;

    const toggle = () => {
      if (disabled) return;
      const next = !isChecked;
      if (!isControlled) setUncontrolledChecked(next);
      onCheckedChange?.(next);
    };

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        onClick={chain(onClick, toggle)}
        className={cx(
          "sora-switch",
          size === "sm" && "sora-switch--sm",
          isChecked && "sora-switch--checked",
          disabled && "sora-switch--disabled",
          className,
        )}
        {...props}
      >
        <span className="sora-switch__thumb" />
      </button>
    );
  },
);
Switch.displayName = "Switch";
