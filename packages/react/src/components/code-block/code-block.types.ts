import type { HTMLAttributes, ReactNode } from "react";
import type { ButtonProps } from "../button/button.types";
import type { CodeLanguage } from "../../utils/highlight";

export interface CodeBlockProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "destructive";
  /** `sm` suits the output of a tool or a command. */
  size?: "default" | "sm";
}
export interface CodeBlockHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export interface CodeBlockTitleProps extends HTMLAttributes<HTMLDivElement> {}
export interface CodeBlockActionsProps extends HTMLAttributes<HTMLDivElement> {}
export interface CodeBlockFooterProps extends HTMLAttributes<HTMLDivElement> {}
export interface CodeBlockCopyButtonProps extends Omit<ButtonProps, "value"> {
  /** The text to copy. */
  value: string;
}
export interface CodeBlockContentProps extends HTMLAttributes<HTMLPreElement> {
  /** The code as text, or a list of CodeBlockLine. */
  children?: ReactNode;
  /** Colors the code, when it is text. */
  language?: CodeLanguage;
  /** Wraps long lines instead of scrolling sideways. */
  wrap?: boolean;
  lineNumbers?: boolean;
  /** Number of the first line. */
  startLine?: number;
}
export interface CodeBlockLineProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "added" | "removed" | "highlighted";
}
