import type { ReactNode, HTMLAttributes, ButtonHTMLAttributes } from "react";

export type ToastVariant =
  "default" | "success" | "info" | "warning" | "destructive" | "loading";

export type ToastPosition =
  | "top-start"
  | "top-center"
  | "top-end"
  | "bottom-start"
  | "bottom-center"
  | "bottom-end";

/** What a toast says while a promise runs and after it. */
export interface ToastPromiseMessages<T> {
  loading: ReactNode;
  success: ReactNode | ((value: T) => ReactNode);
  error: ReactNode | ((error: unknown) => ReactNode);
}

export interface ToastData {
  id: string;
  title?: ReactNode;
  description?: ReactNode;
  /** Shown before the text. */
  icon?: ReactNode;
  variant?: ToastVariant;
  /** Milliseconds until it closes. `Infinity` keeps it open. */
  duration?: number;
  action?: ReactNode;
}

export interface ToastProviderProps {
  /** Maximum number of toasts visible simultaneously */
  maxToasts?: number;
  /** The corner or edge of the page that the toasts appear at. */
  position?: ToastPosition;
  children?: ReactNode;
}

export interface ToastViewportProps extends HTMLAttributes<HTMLDivElement> {}

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  id: string;
  variant?: ToastVariant;
  children?: ReactNode;
}

export interface ToastTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children?: ReactNode;
}

export interface ToastDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
}

export interface ToastCloseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
}

export interface ToastActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
}
