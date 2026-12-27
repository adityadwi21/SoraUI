import { forwardRef } from "react";
import { chain } from "../../utils/events";
import { createPart, cx } from "../../utils/part";
import { Button } from "../button/button";
import type {
  InputGroupAddonProps,
  InputGroupButtonProps,
  InputGroupInputProps,
  InputGroupProps,
  InputGroupTextareaProps,
  InputGroupTextProps,
} from "./input-group.types";

export const InputGroup = createPart<InputGroupProps, HTMLDivElement>(
  "InputGroup",
  "div",
  "sora-input-group",
  {},
  { role: "group" },
);

export const InputGroupAddon = forwardRef<HTMLDivElement, InputGroupAddonProps>(
  ({ align = "inline-start", className, onClick, ...props }, ref) => (
    <div
      ref={ref}
      // A click on an icon or text goes to the control, as with a label
      onClick={chain(onClick, (e) => {
        if ((e.target as HTMLElement).closest("button, a, input, select"))
          return;
        e.currentTarget.parentElement
          ?.querySelector<HTMLElement>(".sora-input-group__control")
          ?.focus();
      })}
      className={cx(
        "sora-input-group__addon",
        `sora-input-group__addon--${align}`,
        className,
      )}
      {...props}
    />
  ),
);
InputGroupAddon.displayName = "InputGroupAddon";

export const InputGroupButton = forwardRef<
  HTMLButtonElement,
  InputGroupButtonProps
>(({ size = "xs", variant = "ghost", className, ...props }, ref) => (
  <Button
    ref={ref}
    variant={variant}
    size="sm"
    className={cx(
      "sora-input-group__button",
      `sora-input-group__button--${size}`,
      className,
    )}
    {...props}
  />
));
InputGroupButton.displayName = "InputGroupButton";

export const InputGroupText = createPart<InputGroupTextProps, HTMLSpanElement>(
  "InputGroupText",
  "span",
  "sora-input-group__text",
);
export const InputGroupInput = createPart<
  InputGroupInputProps,
  HTMLInputElement
>("InputGroupInput", "input", "sora-input-group__control");
export const InputGroupTextarea = createPart<
  InputGroupTextareaProps,
  HTMLTextAreaElement
>(
  "InputGroupTextarea",
  "textarea",
  "sora-input-group__control sora-input-group__textarea",
);
