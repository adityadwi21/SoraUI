import type { ButtonHTMLAttributes, HTMLAttributes } from "react";
import type { ToggleSize, ToggleVariant } from "../toggle/toggle.types";

interface ToggleGroupBaseProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> {
  variant?: ToggleVariant | undefined;
  size?: ToggleSize | undefined;
  /** Space between the items in steps of 0.25rem. At 0 they are joined. */
  spacing?: number | undefined;
  orientation?: "horizontal" | "vertical" | undefined;
  disabled?: boolean | undefined;
}
interface ToggleGroupSingleProps extends ToggleGroupBaseProps {
  /** Whether one item or several can be on. */
  type?: "single" | undefined;
  /** The items that are on. An empty string means none in a single group. */
  value?: string | undefined;
  defaultValue?: string | undefined;
  onValueChange?: ((value: string) => void) | undefined;
}
interface ToggleGroupMultipleProps extends ToggleGroupBaseProps {
  type: "multiple";
  value?: string[] | undefined;
  defaultValue?: string[] | undefined;
  onValueChange?: ((value: string[]) => void) | undefined;
}
export type ToggleGroupProps =
  ToggleGroupSingleProps | ToggleGroupMultipleProps;

export interface ToggleGroupItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "value"
> {
  value: string;
}
