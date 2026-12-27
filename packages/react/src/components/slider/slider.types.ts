import type { HTMLAttributes } from "react";

/** One number has one thumb. An array has a thumb for each number in it. */
export interface SliderProps<
  Value extends number | number[] = number | number[],
> extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  value?: Value | undefined;
  defaultValue?: Value | undefined;
  min?: number | undefined;
  max?: number | undefined;
  step?: number | undefined;
  onValueChange?:
    ((value: Value extends number[] ? number[] : number) => void) | undefined;
  orientation?: "horizontal" | "vertical" | undefined;
  /** Names each thumb for screen readers, such as "Minimum" and "Maximum". */
  thumbLabels?: string[] | undefined;
  disabled?: boolean | undefined;
}
