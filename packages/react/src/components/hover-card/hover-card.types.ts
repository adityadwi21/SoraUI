import type { HTMLAttributes, ReactNode } from "react";
import type { Placement } from "@soraui/hooks";

export interface HoverCardProps {
  openDelay?: number | undefined;
  closeDelay?: number | undefined;
  children?: ReactNode | undefined;
}
export interface HoverCardTriggerProps extends HTMLAttributes<HTMLSpanElement> {}
export interface HoverCardContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Where the card opens, relative to its trigger. */
  placement?: Placement | undefined;
}
