import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export interface MenuCheckboxItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean | undefined;
  /** The menu stays open, so that several items can be changed at once. */
  onCheckedChange?: ((checked: boolean) => void) | undefined;
}
export interface MenuRadioGroupProps extends HTMLAttributes<HTMLDivElement> {
  value?: string | undefined;
  onValueChange?: ((value: string) => void) | undefined;
}
export interface MenuRadioItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "value"
> {
  value: string;
}
export interface MenuGroupProps extends HTMLAttributes<HTMLDivElement> {}
export interface MenuShortcutProps extends HTMLAttributes<HTMLSpanElement> {}
export interface MenuSubProps {
  children?: ReactNode | undefined;
}
export interface MenuSubTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {}
export interface MenuSubContentProps extends HTMLAttributes<HTMLDivElement> {}
