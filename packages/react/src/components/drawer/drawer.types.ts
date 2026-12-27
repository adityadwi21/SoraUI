import type { HTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type DrawerSide = "left" | "right" | "top" | "bottom";

export interface DrawerProps {
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  side?: DrawerSide | undefined;
  children?: ReactNode | undefined;
}
export interface DrawerTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean | undefined;
}
export interface DrawerContentProps extends HTMLAttributes<HTMLDivElement> {
  /** The edge it slides in from. Replaces the `side` of the Drawer. */
  side?: DrawerSide | undefined;
}
export interface DrawerHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export interface DrawerTitleProps extends HTMLAttributes<HTMLHeadingElement> {}
export interface DrawerDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}
export interface DrawerFooterProps extends HTMLAttributes<HTMLDivElement> {}
export interface DrawerCloseProps extends HTMLAttributes<HTMLButtonElement> {
  asChild?: boolean | undefined;
}
export interface DrawerHandleProps extends HTMLAttributes<HTMLDivElement> {}
