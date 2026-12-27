import type { HTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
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

export interface MenubarProps extends HTMLAttributes<HTMLDivElement> {}
export interface MenubarMenuProps {
  children?: ReactNode | undefined;
}
export interface MenubarTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {}
export interface MenubarContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface MenubarItemProps extends HTMLAttributes<HTMLDivElement> {
  disabled?: boolean | undefined;
}
export interface MenubarCheckboxItemProps extends MenuCheckboxItemProps {}
export interface MenubarGroupProps extends MenuGroupProps {}
export interface MenubarRadioGroupProps extends MenuRadioGroupProps {}
export interface MenubarRadioItemProps extends MenuRadioItemProps {}
export interface MenubarShortcutProps extends MenuShortcutProps {}
export interface MenubarSubProps extends MenuSubProps {}
export interface MenubarSubContentProps extends MenuSubContentProps {}
export interface MenubarSubTriggerProps extends MenuSubTriggerProps {}
