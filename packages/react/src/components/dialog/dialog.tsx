import {
  createContext,
  useContext,
  useState,
  useRef,
  useId,
  useCallback,
  forwardRef,
  isValidElement,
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
  DialogProps,
  DialogTriggerProps,
  DialogOverlayProps,
  DialogContentProps,
  DialogHeaderProps,
  DialogTitleProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogCloseProps,
} from "./dialog.types";

interface DialogContextValue extends LabelIds {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
}

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext() {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error("Dialog sub-components must be used within a <Dialog>");
  }
  return context;
}

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export function Dialog({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const labelIds = useLabelIds();
  const triggerRef = useRef<HTMLElement | null>(null);

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange],
  );

  return (
    <DialogContext.Provider value={{ open, setOpen, triggerRef, ...labelIds }}>
      {children}
    </DialogContext.Provider>
  );
}

export const DialogTrigger = forwardRef<HTMLElement, DialogTriggerProps>(
  ({ asChild, children, className, onClick, ...props }, ref) => {
    const { open, setOpen, triggerRef } = useDialogContext();

    const mergedRef = (node: HTMLElement | null) => {
      triggerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref)
        (ref as React.MutableRefObject<HTMLElement | null>).current = node;
    };

    const handleClick = (e: React.MouseEvent<HTMLElement>) => {
      setOpen(!open);
      onClick?.(e as React.MouseEvent<HTMLButtonElement>);
    };

    const triggerProps = {
      ref: mergedRef,
      "aria-haspopup": "dialog" as const,
      "aria-expanded": open,
      onClick: handleClick,
      className: cx("sora-dialog__trigger", className),
      ...props,
    };

    if (asChild && isValidElement(children)) {
      // The trigger class resets button styles; the consumer's element keeps its own
      return cloneAsChild(children, { ...triggerProps, className });
    }

    return (
      <button type="button" {...triggerProps}>
        {children}
      </button>
    );
  },
);
DialogTrigger.displayName = "DialogTrigger";

export const DialogOverlay = forwardRef<HTMLDivElement, DialogOverlayProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cx("sora-dialog__overlay", className)}
        {...props}
      />
    );
  },
);
DialogOverlay.displayName = "DialogOverlay";

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(
  ({ closeOnOverlayClick = true, className, children, ...props }, ref) => {
    const { open, setOpen, titleId, descriptionId, triggerRef } =
      useDialogContext();
    const themeAttributes = useScopedThemeAttributes();
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const trapRef = useFocusTrap(open, { returnFocusRef: triggerRef });

    useEscapeKey(() => setOpen(false), open);
    useDismissableLayer(wrapperRef, () => {}, open);
    useScrollLock(open);

    const mergedRef = (node: HTMLDivElement | null) => {
      trapRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref)
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
    };

    if (!open) return null;

    return (
      <Portal>
        <div
          ref={wrapperRef}
          className="sora-dialog__wrapper"
          {...themeAttributes}
        >
          <DialogOverlay
            onClick={closeOnOverlayClick ? () => setOpen(false) : undefined}
          />
          <div
            ref={mergedRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            className={cx("sora-dialog__content", className)}
            {...props}
          >
            {children}
          </div>
        </div>
      </Portal>
    );
  },
);
DialogContent.displayName = "DialogContent";

export const DialogHeader = forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx("sora-dialog__header", className)} {...props}>
      {children}
    </div>
  ),
);
DialogHeader.displayName = "DialogHeader";

export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, children, id, ...props }, ref) => {
    const generatedId = useId();
    const titleId = id ?? generatedId;
    useLabel(titleId, useDialogContext().setTitleId);
    return (
      <h2
        ref={ref}
        id={titleId}
        className={cx("sora-dialog__title", className)}
        {...props}
      >
        {children}
      </h2>
    );
  },
);
DialogTitle.displayName = "DialogTitle";

export const DialogDescription = forwardRef<
  HTMLParagraphElement,
  DialogDescriptionProps
>(({ className, children, id, ...props }, ref) => {
  const generatedId = useId();
  const descriptionId = id ?? generatedId;
  useLabel(descriptionId, useDialogContext().setDescriptionId);
  return (
    <p
      ref={ref}
      id={descriptionId}
      className={cx("sora-dialog__description", className)}
      {...props}
    >
      {children}
    </p>
  );
});
DialogDescription.displayName = "DialogDescription";

export const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx("sora-dialog__footer", className)} {...props}>
      {children}
    </div>
  ),
);
DialogFooter.displayName = "DialogFooter";

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(
  ({ asChild, children, className, onClick, ...props }, ref) => {
    const { setOpen } = useDialogContext();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      setOpen(false);
      onClick?.(e);
    };

    if (asChild && isValidElement(children)) {
      return cloneAsChild(children, {
        ref,
        onClick: handleClick,
        className,
        ...props,
      });
    }

    return (
      <button
        ref={ref}
        type="button"
        onClick={handleClick}
        className={cx("sora-dialog__close", className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);
DialogClose.displayName = "DialogClose";
