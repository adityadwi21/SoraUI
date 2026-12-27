import type { HTMLAttributes } from "react";

export interface BubbleProps extends HTMLAttributes<HTMLDivElement> {
  variant?:
    | "default"
    | "secondary"
    | "muted"
    | "tinted"
    | "outline"
    | "ghost"
    | "destructive";
  /** The side of the conversation the bubble sits on. */
  align?: "start" | "end";
}
export interface BubbleContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Render the child element, such as a link or a button, as the bubble. */
  asChild?: boolean;
}
export interface BubbleReactionsProps extends HTMLAttributes<HTMLDivElement> {
  /** The edge of the bubble the reactions overlap. */
  side?: "top" | "bottom";
  align?: "start" | "end";
}
export interface BubbleGroupProps extends HTMLAttributes<HTMLDivElement> {}
