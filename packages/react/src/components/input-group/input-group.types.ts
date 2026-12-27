import type {
  HTMLAttributes,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import type { ButtonProps } from "../button/button.types";

export interface InputGroupProps extends HTMLAttributes<HTMLDivElement> {}
export interface InputGroupAddonProps extends HTMLAttributes<HTMLDivElement> {
  /** Beside the control (`inline-*`) or above and below it (`block-*`). */
  align?: "inline-start" | "inline-end" | "block-start" | "block-end";
}
export interface InputGroupButtonProps extends Omit<ButtonProps, "size"> {
  /** The `icon-*` sizes are square. */
  size?: "xs" | "sm" | "icon-xs" | "icon-sm";
}
export interface InputGroupTextProps extends HTMLAttributes<HTMLSpanElement> {}
export interface InputGroupInputProps extends InputHTMLAttributes<HTMLInputElement> {}
export interface InputGroupTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}
