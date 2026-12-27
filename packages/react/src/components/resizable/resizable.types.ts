import type { HTMLAttributes } from "react";

export interface ResizablePanelGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** `horizontal` puts the panels side by side. */
  orientation?: "horizontal" | "vertical";
  /** Called with the size of every panel in percent after a resize. */
  onLayoutChange?: (sizes: number[]) => void;
}
export interface ResizablePanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Size in percent. The sizes in a group add up to 100. */
  defaultSize?: number;
  /** Smallest size in percent. */
  minSize?: number;
  /** Largest size in percent. */
  maxSize?: number;
}
export interface ResizableHandleProps extends HTMLAttributes<HTMLDivElement> {
  /** Shows a grip on the line between the panels. */
  withHandle?: boolean;
  disabled?: boolean;
}
