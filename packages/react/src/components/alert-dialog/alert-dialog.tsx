import {
  useState,
  useRef,
  useId,
  createContext,
  useContext,
  forwardRef,
  isValidElement,
  type MouseEvent,
} from "react";
import {
  Portal,
  useDismissableLayer,
  useEscapeKey,
  useFocusTrap,
  useScrollLock,
} from "@soraui/hooks";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import { cloneAsChild } from "../../utils/as-child";
import { useLabel, useLabelIds, type LabelIds } from "../../utils/labels";
import type {
  AlertDialogProps,
  AlertDialogTriggerProps,
  AlertDialogContentProps,
  AlertDialogHeaderProps,
  AlertDialogMediaProps,
  AlertDialogTitleProps,
  AlertDialogDescriptionProps,
  AlertDialogFooterProps,
  AlertDialogActionProps,
  AlertDialogCancelProps,
} from "./alert-dialog.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

interface AlertContextValue extends LabelIds {
  open: boolean;
  setOpen: (v: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  cancelRef: React.RefObject<HTMLButtonElement>;
}

const AlertContext = createContext<AlertContextValue | null>(null);

export function AlertDialog({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: AlertDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const labelIds = useLabelIds();
  const triggerRef = useRef<HTMLElement | null>(null);
  const cancelRef = useRef<HTMLButtonElement | null>(null);

  const setOpen = (val: boolean) => {
    if (!isControlled) setUncontrolledOpen(val);
    onOpenChange?.(val);
  };

  return (
    <AlertContext.Provider
      value={{
        open,
        setOpen,
        triggerRef,
        cancelRef: cancelRef as any,
        ...labelIds,
      }}
    >
      {children}
    </AlertContext.Provider>
  );
}

export const AlertDialogTrigger = forwardRef<
  HTMLButtonElement,
  AlertDialogTriggerProps
>(
  (
    { asChild = false, render, className, onClick, children, ...props },
    ref,
  ) => {
    const ctx = useContext(AlertContext);
    if (!ctx) throw new Error("AlertDialogTrigger must be inside AlertDialog");

    const mergedRef = (el: HTMLButtonElement | null) => {
      ctx.triggerRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    };

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      ctx.setOpen(true);
    };

    if (render && isValidElement(render)) {
      return cloneAsChild(render, {
        ref: mergedRef,
        onClick: handleClick,
        className,
        ...props,
      });
    }

    if (asChild && isValidElement(children)) {
      return cloneAsChild(children, {
        ref: mergedRef,
        onClick: handleClick,
        className,
        ...props,
      });
    }

    return (
      <button
        ref={mergedRef}
        type="button"
        className={cx("sora-alert-dialog__trigger", className)}
        onClick={handleClick}
        {...props}
      >
        {children}
      </button>
    );
  },
);
AlertDialogTrigger.displayName = "AlertDialogTrigger";

export const AlertDialogContent = forwardRef<
  HTMLDivElement,
  AlertDialogContentProps
>(({ className, size = "default", children, ...props }, ref) => {
  const ctx = useContext(AlertContext);
  if (!ctx) throw new Error("AlertDialogContent must be inside AlertDialog");

  const themeAttributes = useScopedThemeAttributes();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useFocusTrap(ctx.open, {
    initialFocusRef: ctx.cancelRef,
    returnFocusRef: ctx.triggerRef,
  });
  useEscapeKey(() => ctx.setOpen(false), ctx.open);
  useDismissableLayer(wrapperRef, () => {}, ctx.open);
  useScrollLock(ctx.open);

  if (!ctx.open) return null;

  return (
    <Portal>
      <div
        ref={wrapperRef}
        className="sora-alert-dialog__backdrop"
        {...themeAttributes}
      >
        <div
          ref={(el) => {
            contentRef.current = el;
            if (typeof ref === "function") ref(el);
            else if (ref) (ref as any).current = el;
          }}
          role="alertdialog"
          aria-modal="true"
          aria-labelledby={ctx.titleId}
          aria-describedby={ctx.descriptionId}
          data-size={size}
          className={cx(
            "sora-alert-dialog__content",
            size === "sm" && "sora-alert-dialog__content--sm",
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    </Portal>
  );
});
AlertDialogContent.displayName = "AlertDialogContent";

export const AlertDialogHeader = forwardRef<
  HTMLDivElement,
  AlertDialogHeaderProps
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cx("sora-alert-dialog__header", className)}
    {...props}
  />
));
AlertDialogHeader.displayName = "AlertDialogHeader";

export const AlertDialogMedia = forwardRef<
  HTMLDivElement,
  AlertDialogMediaProps
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cx("sora-alert-dialog__media", className)}
    {...props}
  />
));
AlertDialogMedia.displayName = "AlertDialogMedia";

export const AlertDialogTitle = forwardRef<
  HTMLHeadingElement,
  AlertDialogTitleProps
>(({ className, id, ...props }, ref) => {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  useLabel(titleId, useContext(AlertContext)?.setTitleId);
  return (
    <h2
      ref={ref}
      id={titleId}
      className={cx("sora-alert-dialog__title", className)}
      {...props}
    />
  );
});
AlertDialogTitle.displayName = "AlertDialogTitle";

export const AlertDialogDescription = forwardRef<
  HTMLParagraphElement,
  AlertDialogDescriptionProps
>(({ className, id, ...props }, ref) => {
  const generatedId = useId();
  const descriptionId = id ?? generatedId;
  useLabel(descriptionId, useContext(AlertContext)?.setDescriptionId);
  return (
    <p
      ref={ref}
      id={descriptionId}
      className={cx("sora-alert-dialog__description", className)}
      {...props}
    />
  );
});
AlertDialogDescription.displayName = "AlertDialogDescription";

export const AlertDialogFooter = forwardRef<
  HTMLDivElement,
  AlertDialogFooterProps
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cx("sora-alert-dialog__footer", className)}
    {...props}
  />
));
AlertDialogFooter.displayName = "AlertDialogFooter";

export const AlertDialogAction = forwardRef<
  HTMLButtonElement,
  AlertDialogActionProps
>(({ className, variant = "default", onClick, ...props }, ref) => {
  const ctx = useContext(AlertContext);
  return (
    <button
      ref={ref}
      type="button"
      className={cx(
        "sora-alert-dialog__action",
        variant === "destructive" && "sora-alert-dialog__action--destructive",
        variant === "soft-destructive" &&
          "sora-alert-dialog__action--soft-destructive",
        variant === "outline" && "sora-alert-dialog__cancel",
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        ctx?.setOpen(false);
      }}
      {...props}
    />
  );
});
AlertDialogAction.displayName = "AlertDialogAction";

export const AlertDialogCancel = forwardRef<
  HTMLButtonElement,
  AlertDialogCancelProps
>(({ className, variant = "outline", onClick, ...props }, ref) => {
  const ctx = useContext(AlertContext);
  return (
    <button
      ref={(el) => {
        if (ctx) (ctx.cancelRef as any).current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) (ref as any).current = el;
      }}
      type="button"
      className={cx(
        "sora-alert-dialog__cancel",
        variant === "destructive" && "sora-alert-dialog__action--destructive",
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        ctx?.setOpen(false);
      }}
      {...props}
    />
  );
});
AlertDialogCancel.displayName = "AlertDialogCancel";
