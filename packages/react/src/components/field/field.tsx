import { forwardRef } from "react";
import { createPart, cx } from "../../utils/part";
import type {
  FieldContentProps,
  FieldDescriptionProps,
  FieldErrorProps,
  FieldGroupProps,
  FieldLabelProps,
  FieldLegendProps,
  FieldProps,
  FieldSeparatorProps,
  FieldSetProps,
  FieldTitleProps,
} from "./field.types";

export const Field = createPart<FieldProps, HTMLDivElement>(
  "Field",
  "div",
  "sora-field",
  { orientation: "vertical", invalid: false, disabled: false },
  { role: "group" },
);
export const FieldSet = createPart<FieldSetProps, HTMLFieldSetElement>(
  "FieldSet",
  "fieldset",
  "sora-field-set",
);
export const FieldLegend = createPart<FieldLegendProps, HTMLLegendElement>(
  "FieldLegend",
  "legend",
  "sora-field-legend",
  { variant: "legend" },
);
export const FieldGroup = createPart<FieldGroupProps, HTMLDivElement>(
  "FieldGroup",
  "div",
  "sora-field-group",
);
export const FieldContent = createPart<FieldContentProps, HTMLDivElement>(
  "FieldContent",
  "div",
  "sora-field__content",
);
/** Around a whole Field it becomes a card that can be clicked anywhere. */
export const FieldLabel = createPart<FieldLabelProps, HTMLLabelElement>(
  "FieldLabel",
  "label",
  "sora-field__label",
);
export const FieldTitle = createPart<FieldTitleProps, HTMLDivElement>(
  "FieldTitle",
  "div",
  "sora-field__title",
);
export const FieldDescription = createPart<
  FieldDescriptionProps,
  HTMLParagraphElement
>("FieldDescription", "p", "sora-field__description");

export const FieldSeparator = forwardRef<HTMLDivElement, FieldSeparatorProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx("sora-field-separator", className)} {...props}>
      {children && <span>{children}</span>}
    </div>
  ),
);
FieldSeparator.displayName = "FieldSeparator";

/** Renders nothing while there is no message. */
export const FieldError = forwardRef<HTMLDivElement, FieldErrorProps>(
  ({ errors, className, children, ...props }, ref) => {
    const messages = [
      ...new Set(errors?.map((error) => error?.message).filter(Boolean)),
    ];
    const content =
      children ??
      (messages.length > 1 ? (
        <ul>
          {messages.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      ) : (
        messages[0]
      ));
    if (!content) return null;
    return (
      <div
        ref={ref}
        role="alert"
        className={cx("sora-field__error", className)}
        {...props}
      >
        {content}
      </div>
    );
  },
);
FieldError.displayName = "FieldError";
