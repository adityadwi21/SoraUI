import {
  useState,
  useId,
  useRef,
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
  DrawerProps,
  DrawerTriggerProps,
  DrawerContentProps,
  DrawerHeaderProps,
  DrawerTitleProps,
  DrawerDescriptionProps,
  DrawerFooterProps,
  DrawerCloseProps,
  DrawerSide,
} from "./drawer.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

interface DrawerContextValue extends LabelIds {
  open: boolean;
  setOpen: (v: boolean) => void;
  side: DrawerSide;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
}

const DrawerContext = createContext<DrawerContextValue | null>(null);

export function Drawer({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  side = "right",
  children,
}: DrawerProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const labelIds = useLabelIds();
  const triggerRef = useRef<HTMLElement | null>(null);

  const setOpen = (val: boolean) => {
    if (!isControlled) setUncontrolledOpen(val);
    onOpenChange?.(val);
  };

  return (
    <DrawerContext.Provider
      value={{ open, setOpen, side, triggerRef, ...labelIds }}
    >
      {children}
    </DrawerContext.Provider>
  );
}

export const DrawerTrigger = forwardRef<HTMLButtonElement, DrawerTriggerProps>(
  ({ asChild = false, className, onClick, children, ...props }, ref) => {
    const ctx = useContext(DrawerContext);
    if (!ctx) throw new Error("DrawerTrigger must be within Drawer");

    const mergedRef = (el: HTMLButtonElement | null) => {
      ctx.triggerRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    };

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      ctx.setOpen(true);
    };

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
        className={cx("sora-drawer__trigger", className)}
        onClick={handleClick}
        {...props}
      >
        {children}
      </button>
    );
  },
);
DrawerTrigger.displayName = "DrawerTrigger";

export const DrawerContent = forwardRef<HTMLDivElement, DrawerContentProps>(
  ({ className, children, ...props }, ref) => {
    const ctx = useContext(DrawerContext);
    if (!ctx) throw new Error("DrawerContent must be within Drawer");

    const themeAttributes = useScopedThemeAttributes();
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const contentRef = useFocusTrap(ctx.open, {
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
          {...themeAttributes}
          className="sora-drawer__backdrop"
          onClick={() => ctx.setOpen(false)}
        >
          <div
            ref={(el) => {
              contentRef.current = el;
              if (typeof ref === "function") ref(el);
              else if (ref) (ref as any).current = el;
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={ctx.titleId}
            aria-describedby={ctx.descriptionId}
            onClick={(e) => e.stopPropagation()}
            className={cx(
              "sora-drawer__content",
              `sora-drawer__content--${ctx.side}`,
              className,
            )}
            {...props}
          >
            {children}
          </div>
        </div>
      </Portal>
    );
  },
);
DrawerContent.displayName = "DrawerContent";

export const DrawerHeader = forwardRef<HTMLDivElement, DrawerHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cx("sora-drawer__header", className)}
      {...props}
    />
  ),
);
DrawerHeader.displayName = "DrawerHeader";

export const DrawerTitle = forwardRef<HTMLHeadingElement, DrawerTitleProps>(
  ({ className, id, ...props }, ref) => {
    const generatedId = useId();
    const titleId = id ?? generatedId;
    useLabel(titleId, useContext(DrawerContext)?.setTitleId);
    return (
      <h2
        ref={ref}
        id={titleId}
        className={cx("sora-drawer__title", className)}
        {...props}
      />
    );
  },
);
DrawerTitle.displayName = "DrawerTitle";

export const DrawerDescription = forwardRef<
  HTMLParagraphElement,
  DrawerDescriptionProps
>(({ className, id, ...props }, ref) => {
  const generatedId = useId();
  const descriptionId = id ?? generatedId;
  useLabel(descriptionId, useContext(DrawerContext)?.setDescriptionId);
  return (
    <p
      ref={ref}
      id={descriptionId}
      className={cx("sora-drawer__description", className)}
      {...props}
    />
  );
});
DrawerDescription.displayName = "DrawerDescription";

export const DrawerFooter = forwardRef<HTMLDivElement, DrawerFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cx("sora-drawer__footer", className)}
      {...props}
    />
  ),
);
DrawerFooter.displayName = "DrawerFooter";

export const DrawerClose = forwardRef<HTMLButtonElement, DrawerCloseProps>(
  ({ className, onClick, ...props }, ref) => {
    const ctx = useContext(DrawerContext);
    return (
      <button
        ref={ref}
        type="button"
        className={cx("sora-drawer__close", className)}
        onClick={(e) => {
          onClick?.(e);
          ctx?.setOpen(false);
        }}
        {...props}
      />
    );
  },
);
DrawerClose.displayName = "DrawerClose";
