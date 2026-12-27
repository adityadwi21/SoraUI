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
  usePositioning,
  Portal,
  useEscapeKey,
  useDismissableLayer,
  useFocusTrap,
} from "@soraui/hooks";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import { cloneAsChild } from "../../utils/as-child";
import { chain } from "../../utils/events";
import {
  OnMount,
  getTabbable,
  handleEdgeTab,
  returnFocus,
} from "../../utils/focus";
import type {
  PopoverProps,
  PopoverTriggerProps,
  PopoverContentProps,
  PopoverCloseProps,
} from "./popover.types";

interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  /** How the trigger opened it, if it did */
  openedByRef: React.MutableRefObject<"pointer" | "keyboard" | null>;
  contentId: string;
}

const PopoverContext = createContext<PopoverContextValue | null>(null);

function usePopoverContext() {
  const context = useContext(PopoverContext);
  if (!context) {
    throw new Error("Popover sub-components must be used within a <Popover>");
  }
  return context;
}

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export function Popover({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: PopoverProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const triggerRef = useRef<HTMLElement | null>(null);
  const openedByRef = useRef<"pointer" | "keyboard" | null>(null);
  const contentId = useId();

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
    <PopoverContext.Provider
      value={{ open, setOpen, triggerRef, openedByRef, contentId }}
    >
      {children}
    </PopoverContext.Provider>
  );
}

export const PopoverTrigger = forwardRef<HTMLElement, PopoverTriggerProps>(
  ({ asChild, children, className, onClick, ...props }, ref) => {
    const { open, setOpen, triggerRef, openedByRef, contentId } =
      usePopoverContext();

    const mergedRef = (node: HTMLElement | null) => {
      (triggerRef as React.MutableRefObject<HTMLElement | null>).current = node;
      if (typeof ref === "function") ref(node);
      else if (ref)
        (ref as React.MutableRefObject<HTMLElement | null>).current = node;
    };

    const handleClick = (e: React.MouseEvent<HTMLElement>) => {
      openedByRef.current = e.detail === 0 ? "keyboard" : "pointer";
      setOpen(!open);
      onClick?.(e as React.MouseEvent<HTMLButtonElement>);
    };

    const triggerProps = {
      ref: mergedRef,
      "aria-haspopup": "dialog" as const,
      "aria-expanded": open,
      "aria-controls": open ? contentId : undefined,
      onClick: handleClick,
      className: cx("sora-popover__trigger", className),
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
PopoverTrigger.displayName = "PopoverTrigger";

export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  (
    {
      placement = "bottom",
      offset = 8,
      trapFocus = false,
      className,
      style: propStyle,
      onKeyDown,
      children,
      ...props
    },
    ref,
  ) => {
    const { open, setOpen, triggerRef, openedByRef, contentId } =
      usePopoverContext();
    const themeAttributes = useScopedThemeAttributes();
    const contentRef = useRef<HTMLDivElement | null>(null);

    const { style, actualPlacement } = usePositioning(triggerRef, contentRef, {
      placement,
      offset,
      enabled: open,
    });

    const close = () => {
      returnFocus(contentRef.current, triggerRef.current);
      setOpen(false);
    };
    useEscapeKey(close, open);
    useDismissableLayer([triggerRef, contentRef], close, open);
    const trapRef = useFocusTrap(open && trapFocus, {
      returnFocusRef: triggerRef,
    });

    // A popover that opens by itself must not take the focus away
    const focusContent = () => {
      const content = contentRef.current;
      const openedBy = openedByRef.current;
      openedByRef.current = null;
      if (!content || !openedBy || trapFocus) return;
      if (content.contains(document.activeElement)) return;
      const first = openedBy === "keyboard" && getTabbable(content)[0];
      (first || content).focus();
    };

    const mergedRef = (node: HTMLDivElement | null) => {
      contentRef.current = node;
      trapRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref)
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
    };

    if (!open) return null;

    return (
      <Portal>
        <div
          {...themeAttributes}
          ref={mergedRef}
          id={contentId}
          role="dialog"
          aria-modal={trapFocus ? "true" : "false"}
          tabIndex={-1}
          onKeyDown={chain(onKeyDown, (e) => {
            if (!trapFocus) handleEdgeTab(e, triggerRef.current, close);
          })}
          style={{ ...style, ...propStyle }}
          className={cx(
            "sora-popover__content",
            "sora-popover__content--" + actualPlacement,
            className,
          )}
          {...props}
        >
          {children}
        </div>
        <OnMount run={focusContent} />
      </Portal>
    );
  },
);
PopoverContent.displayName = "PopoverContent";

export const PopoverClose = forwardRef<HTMLButtonElement, PopoverCloseProps>(
  ({ asChild, children, className, onClick, ...props }, ref) => {
    const { setOpen, triggerRef } = usePopoverContext();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      triggerRef.current?.focus();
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
        className={cx("sora-popover__close", className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);
PopoverClose.displayName = "PopoverClose";
