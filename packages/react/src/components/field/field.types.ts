import type {
  FieldsetHTMLAttributes,
  HTMLAttributes,
  LabelHTMLAttributes,
} from "react";

export interface FieldProps extends HTMLAttributes<HTMLDivElement> {
  /** `responsive` is horizontal once the FieldGroup around it is wide enough. */
  orientation?: "vertical" | "horizontal" | "responsive";
  /** Shows the label in the error color. Set `aria-invalid` on the control too. */
  invalid?: boolean;
  /** Dims the label and the description. */
  disabled?: boolean;
}
export interface FieldSetProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {}
export interface FieldLegendProps extends HTMLAttributes<HTMLLegendElement> {
  /** `label` gives the legend the size of a field label. */
  variant?: "legend" | "label";
}
export interface FieldGroupProps extends HTMLAttributes<HTMLDivElement> {}
export interface FieldContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface FieldLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {}
export interface FieldTitleProps extends HTMLAttributes<HTMLDivElement> {}
export interface FieldDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}
export interface FieldSeparatorProps extends HTMLAttributes<HTMLDivElement> {}
export interface FieldErrorProps extends HTMLAttributes<HTMLDivElement> {
  /** Messages to list, for example from a validation library. */
  errors?: ({ message?: string | undefined } | undefined)[] | undefined;
}
