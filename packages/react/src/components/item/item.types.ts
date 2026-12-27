import type { HTMLAttributes } from "react";

export interface ItemProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "muted";
  size?: "default" | "sm" | "xs";
  /** Render the child element, such as a link, as the item. */
  asChild?: boolean;
}
export interface ItemGroupProps extends HTMLAttributes<HTMLDivElement> {}
export interface ItemSeparatorProps extends HTMLAttributes<HTMLHRElement> {}
export interface ItemMediaProps extends HTMLAttributes<HTMLDivElement> {
  /** `icon` frames an icon, `image` crops a picture to a square. */
  variant?: "default" | "icon" | "image";
}
export interface ItemContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface ItemTitleProps extends HTMLAttributes<HTMLDivElement> {}
export interface ItemDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}
export interface ItemActionsProps extends HTMLAttributes<HTMLDivElement> {}
export interface ItemHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export interface ItemFooterProps extends HTMLAttributes<HTMLDivElement> {}
