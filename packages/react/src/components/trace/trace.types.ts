import type { ButtonHTMLAttributes, HTMLAttributes } from "react";

export interface TraceProps extends HTMLAttributes<HTMLDivElement> {}
export interface TraceLineProps extends HTMLAttributes<HTMLSpanElement> {
  /** The state of the step. The title shimmers while it is running. */
  status?: "running" | "error" | "pending" | undefined;
}
export interface TraceIconProps extends HTMLAttributes<HTMLSpanElement> {}
export interface TraceTitleProps extends HTMLAttributes<HTMLSpanElement> {}
export interface TraceDescriptionProps extends HTMLAttributes<HTMLSpanElement> {}
export interface TraceCollapsibleProps extends HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}
export interface TraceCollapsibleTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {}
export interface TraceCollapsibleContentProps extends HTMLAttributes<HTMLDivElement> {}
