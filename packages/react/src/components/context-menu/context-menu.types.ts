import type { HTMLAttributes, ReactNode } from "react";
import type {
  MenuCheckboxItemProps,
  MenuGroupProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuShortcutProps,
  MenuSubProps,
  MenuSubContentProps,
  MenuSubTriggerProps,
} from "../menu/menu.types";

export interface ContextMenuProps {
  children?: ReactNode | undefined;
}
export interface ContextMenuTriggerProps extends HTMLAttributes<HTMLDivElement> {}
export interface ContextMenuContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface ContextMenuItemProps extends HTMLAttributes<HTMLDivElement> {
  disabled?: boolean | undefined;
  /** Shows the item in the error color, for actions such as deleting. */
  destructive?: boolean | undefined;
}
export interface ContextMenuLabelProps extends HTMLAttributes<HTMLDivElement> {}
export interface ContextMenuSeparatorProps extends HTMLAttributes<HTMLDivElement> {}
export interface ContextMenuCheckboxItemProps extends MenuCheckboxItemProps {}
export interface ContextMenuGroupProps extends MenuGroupProps {}
export interface ContextMenuRadioGroupProps extends MenuRadioGroupProps {}
export interface ContextMenuRadioItemProps extends MenuRadioItemProps {}
export interface ContextMenuShortcutProps extends MenuShortcutProps {}
export interface ContextMenuSubProps extends MenuSubProps {}
export interface ContextMenuSubContentProps extends MenuSubContentProps {}
export interface ContextMenuSubTriggerProps extends MenuSubTriggerProps {}
