import type { HTMLAttributes } from "react";

export interface MessageProps extends HTMLAttributes<HTMLDivElement> {
  /** `end` puts the message on the side of the current user. */
  align?: "start" | "end";
}
export interface MessageGroupProps extends HTMLAttributes<HTMLDivElement> {}
export interface MessageAvatarProps extends HTMLAttributes<HTMLDivElement> {}
export interface MessageContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface MessageHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export interface MessageFooterProps extends HTMLAttributes<HTMLDivElement> {}
