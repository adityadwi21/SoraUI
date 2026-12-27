import type { HTMLAttributes } from "react";

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}
export interface ButtonGroupTextProps extends HTMLAttributes<HTMLDivElement> {
  /** Render the child element, such as a label, instead of a div. */
  asChild?: boolean;
}
export interface ButtonGroupSeparatorProps extends HTMLAttributes<HTMLDivElement> {}
