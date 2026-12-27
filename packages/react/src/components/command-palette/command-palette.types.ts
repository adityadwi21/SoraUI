import type { HTMLAttributes, ReactNode } from "react";

export interface CommandPaletteProps {
  open?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  placeholder?: string | undefined;
  children?: ReactNode | undefined;
}
export interface CommandItemProps extends HTMLAttributes<HTMLDivElement> {
  onSelect?: (() => void) | undefined;
  disabled?: boolean | undefined;
}
export interface CommandProps extends HTMLAttributes<HTMLDivElement> {
  placeholder?: string | undefined;
  /** Shown when nothing matches the search. */
  emptyText?: ReactNode | undefined;
  autoFocus?: boolean | undefined;
}
export interface CommandGroupProps extends HTMLAttributes<HTMLDivElement> {
  heading?: ReactNode | undefined;
}
export interface CommandSeparatorProps extends HTMLAttributes<HTMLDivElement> {}
export interface CommandShortcutProps extends HTMLAttributes<HTMLSpanElement> {}
