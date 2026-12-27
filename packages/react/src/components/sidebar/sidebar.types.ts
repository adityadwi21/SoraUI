import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactNode,
} from "react";

export interface SidebarProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** Whether the sidebar starts open, when `open` is not set. */
  defaultOpen?: boolean | undefined;
  open?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
}
export interface SidebarProps extends HTMLAttributes<HTMLDivElement> {
  /** The sides swap in right-to-left pages. */
  side?: "left" | "right" | undefined;
  /** `floating` and `inset` leave space around the sidebar or the page. */
  variant?: "sidebar" | "floating" | "inset" | undefined;
  /** What closing does: slide away, shrink to icons, or nothing. */
  collapsible?: "offcanvas" | "icon" | "none" | undefined;
}
export interface SidebarTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {}
export interface SidebarRailProps extends ButtonHTMLAttributes<HTMLButtonElement> {}
export interface SidebarInsetProps extends HTMLAttributes<HTMLElement> {}
export interface SidebarHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export interface SidebarContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface SidebarFooterProps extends HTMLAttributes<HTMLDivElement> {}
export interface SidebarSeparatorProps extends HTMLAttributes<HTMLHRElement> {}
export interface SidebarGroupProps extends HTMLAttributes<HTMLDivElement> {}
export interface SidebarGroupLabelProps extends HTMLAttributes<HTMLDivElement> {
  asChild?: boolean | undefined;
}
export interface SidebarGroupActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean | undefined;
}
export interface SidebarGroupContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface SidebarMenuProps extends HTMLAttributes<HTMLUListElement> {}
export interface SidebarMenuItemProps extends HTMLAttributes<HTMLLIElement> {}
export interface SidebarMenuButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean | undefined;
  /** Marks the page that is open now. */
  isActive?: boolean | undefined;
  size?: "sm" | "md" | "lg" | undefined;
  /** Shown beside the icon while the sidebar is shrunk to icons. */
  tooltip?: ReactNode | undefined;
}
export interface SidebarMenuActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean | undefined;
  /** Hides the action until its item is hovered or focused. */
  showOnHover?: boolean | undefined;
}
export interface SidebarMenuBadgeProps extends HTMLAttributes<HTMLDivElement> {}
export interface SidebarMenuSkeletonProps extends HTMLAttributes<HTMLDivElement> {
  showIcon?: boolean | undefined;
}
export interface SidebarMenuSubProps extends HTMLAttributes<HTMLUListElement> {}
export interface SidebarMenuSubItemProps extends HTMLAttributes<HTMLLIElement> {}
export interface SidebarMenuSubButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean | undefined;
  isActive?: boolean | undefined;
}
