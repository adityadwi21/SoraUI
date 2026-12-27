import { forwardRef, useState } from "react";
import { chain } from "../../utils/events";
import { cx } from "../../utils/part";
import type { ToggleProps } from "./toggle.types";

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      pressed: controlledPressed,
      defaultPressed = false,
      onPressedChange,
      variant = "default",
      size = "default",
      className,
      onClick,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledPressed, setUncontrolledPressed] =
      useState(defaultPressed);
    const pressed = controlledPressed ?? uncontrolledPressed;

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={pressed}
        onClick={chain(onClick, () => {
          setUncontrolledPressed(!pressed);
          onPressedChange?.(!pressed);
        })}
        className={cx(
          "sora-toggle",
          `sora-toggle--${variant}`,
          `sora-toggle--${size}`,
          className,
        )}
        {...props}
      />
    );
  },
);
Toggle.displayName = "Toggle";
