import type { HTMLAttributes, ReactNode } from "react";
import type { ButtonProps } from "../button/button.types";

export interface MessageScrollerProviderProps {
  /** Follow new content while the reader is at the end. */
  autoScroll?: boolean;
  /** Where a conversation opens. `last-anchor` is the start of the last turn. */
  defaultScrollPosition?: "start" | "end" | "last-anchor";
  /** Pixels of the previous message that stay visible above a new turn. */
  scrollPreviousItemPeek?: number;
  children?: ReactNode;
}
export interface MessageScrollerProps extends HTMLAttributes<HTMLDivElement> {}
export interface MessageScrollerViewportProps extends HTMLAttributes<HTMLDivElement> {}
export interface MessageScrollerContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface MessageScrollerItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Name to jump to with `scrollToMessage`. */
  messageId?: string;
  /** Starts a turn: when added, the item moves to the top of the view. */
  scrollAnchor?: boolean;
}
export interface MessageScrollerButtonProps extends ButtonProps {
  /** The end of the conversation it goes to. */
  direction?: "start" | "end";
}
