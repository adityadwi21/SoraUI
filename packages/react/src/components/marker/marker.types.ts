import type { HTMLAttributes } from "react";

export interface MarkerProps extends HTMLAttributes<HTMLDivElement> {
  /** `border` draws a line under the row, `separator` a line on both sides. */
  variant?: "default" | "border" | "separator";
  /** Render the child element, such as a link or a button, as the marker. */
  asChild?: boolean;
}
export interface MarkerIconProps extends HTMLAttributes<HTMLSpanElement> {}
export interface MarkerContentProps extends HTMLAttributes<HTMLSpanElement> {
  /** Moves a light over the text while something is in progress. */
  shimmer?: boolean;
}
