import type { HTMLAttributes } from "react";

export interface InputOTPProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  /** Drops other characters. `alphanumeric` also shows a letter keyboard. */
  characters?: "numeric" | "alphanumeric" | undefined;
  /** Shows a dash after every so many slots. */
  groupSize?: number | undefined;
  length?: number | undefined;
  value?: string | undefined;
  defaultValue?: string | undefined;
  onValueChange?: ((code: string) => void) | undefined;
  disabled?: boolean | undefined;
  autoFocus?: boolean | undefined;
}
