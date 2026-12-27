import type { HTMLAttributes } from "react";

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** The direction the content scrolls in. */
  orientation?: "vertical" | "horizontal" | "both";
}
