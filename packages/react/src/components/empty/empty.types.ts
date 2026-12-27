import type { HTMLAttributes } from "react";

export interface EmptyProps extends HTMLAttributes<HTMLDivElement> {
  /** `outline` draws a dashed border, `muted` fills the background. */
  variant?: "default" | "outline" | "muted";
}
export interface EmptyHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export interface EmptyMediaProps extends HTMLAttributes<HTMLDivElement> {
  /** `icon` puts the icon in a small filled square. */
  variant?: "default" | "icon";
}
export interface EmptyTitleProps extends HTMLAttributes<HTMLDivElement> {}
export interface EmptyDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}
export interface EmptyContentProps extends HTMLAttributes<HTMLDivElement> {}
