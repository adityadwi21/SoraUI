import {
  createContext,
  useContext,
  useState,
  useRef,
  useId,
  useCallback,
  useEffect,
  forwardRef,
  isValidElement,
} from "react";
import { usePositioning, Portal, useEscapeKey } from "@soraui/hooks";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import { cloneAsChild } from "../../utils/as-child";
import { chain } from "../../utils/events";
import type {
  TooltipProps,
  TooltipTriggerProps,
  TooltipContentProps,
} from "./tooltip.types";

interface TooltipContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  contentId: string;
  delay: number;
}

const TooltipContext = createContext<TooltipContextValue | null>(null);

function useTooltipContext() {
  const context = useContext(TooltipContext);
  if (!context) {
    throw new Error("Tooltip sub-components must be used within a <Tooltip>");
  }
  return context;
}

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export function Tooltip({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  delay = 200,
  children,
}: TooltipProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const triggerRef = useRef<HTMLElement | null>(null);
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
    <TooltipContext.Provider
      value={{ open, setOpen, triggerRef, contentId, delay }}
    >
      {children}
    </TooltipContext.Provider>
  );
}

export const TooltipTrigger = forwardRef<HTMLElement, TooltipTriggerProps>(
  (
    {
      asChild,
      children,
      className,
      onPointerDown,
      onPointerEnter,
      onPointerLeave,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      ...props
    },
    ref,
  ) => {
    const { open, setOpen, triggerRef, contentId, delay } = useTooltipContext();
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const lastTouchRef = useRef(-Infinity);

    useEffect(
      () => () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      },
      [],
    );

    // After a tap, browsers also send the mouse and focus events of a click.
    // Showing the tooltip then would cover the page until the next tap.
    const isFromTouch = () => Date.now() - lastTouchRef.current < 1000;
    const noteTouch = (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") lastTouchRef.current = Date.now();
    };

    const handleOpen = () => {
      if (isFromTouch()) return;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (delay === 0) {
        setOpen(true);
      } else {
        timeoutRef.current = setTimeout(() => {
          setOpen(true);
        }, delay);
      }
    };

    const handleClose = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setOpen(false);
    };

    const mergedRef = (node: HTMLElement | null) => {
      (triggerRef as React.MutableRefObject<HTMLElement | null>).current = node;
      if (typeof ref === "function") ref(node);
      else if (ref)
        (ref as React.MutableRefObject<HTMLElement | null>).current = node;
    };

    const triggerProps = {
      ref: mergedRef,
      "aria-describedby": open ? contentId : undefined,
      onPointerDown: chain(onPointerDown, noteTouch),
      onPointerEnter: chain(onPointerEnter, (e) => {
        noteTouch(e);
        handleOpen();
      }),
      onPointerLeave: chain(onPointerLeave, (e) => {
        noteTouch(e);
        handleClose();
      }),
      onMouseEnter: chain(onMouseEnter, handleOpen),
      onMouseLeave: chain(onMouseLeave, handleClose),
      onFocus: chain(onFocus, handleOpen),
      onBlur: chain(onBlur, handleClose),
      className: cx("sora-tooltip__trigger", className),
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
TooltipTrigger.displayName = "TooltipTrigger";

export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(
  (
    {
      placement = "top",
      offset = 6,
      className,
      style: propStyle,
      children,
      ...props
    },
    ref,
  ) => {
    const { open, setOpen, triggerRef, contentId } = useTooltipContext();
    const themeAttributes = useScopedThemeAttributes();
    const contentRef = useRef<HTMLDivElement | null>(null);

    const { style, actualPlacement } = usePositioning(triggerRef, contentRef, {
      placement,
      offset,
      enabled: open,
    });

    useEscapeKey(() => setOpen(false), open);

    const mergedRef = (node: HTMLDivElement | null) => {
      contentRef.current = node;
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
          role="tooltip"
          style={{ ...style, ...propStyle }}
          className={cx(
            "sora-tooltip__content",
            "sora-tooltip__content--" + actualPlacement,
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </Portal>
    );
  },
);
TooltipContent.displayName = "TooltipContent";
