import type { InputHTMLAttributes } from "react";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  /** Size variant */
  size?: InputSize;
  /** Error state */
  error?: boolean;
  /** Message under the field. Also marks the field as invalid. */
  errorMessage?: string;
}
