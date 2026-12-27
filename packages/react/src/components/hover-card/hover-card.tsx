import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  forwardRef,
} from "react";
import {
  usePositioning,
  Portal,
  useDismissableLayer,
  useEscapeKey,
} from "@soraui/hooks";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import { chain } from "../../utils/events";
import type {
  HoverCardProps,
  HoverCardTriggerProps,
  HoverCardContentProps,
} from "./hover-card.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

interface HoverCardContextValue {
  open: boolean;
  scheduleOpen: (v: boolean) => void;
  setOpenNow: (v: boolean) => void;
  triggerRef: React.RefObject<HTMLSpanElement>;
}

const HoverCardContext = createContext<HoverCardContextValue | null>(null);

export function HoverCard({
  openDelay = 200,
  closeDelay = 300,
  children,
}: HoverCardProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  // Shared by trigger and content, so moving between them cancels the close
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const scheduleOpen = (next: boolean) => {
    clearTimeout(timeoutRef.current);
    const delay = next ? openDelay : closeDelay;
    if (delay <= 0) setOpen(next);
    else timeoutRef.current = setTimeout(() => setOpen(next), delay);
  };

  const setOpenNow = (next: boolean) => {
    clearTimeout(timeoutRef.current);
    setOpen(next);
  };

  return (
    <HoverCardContext.Provider
      value={{
        open,
        scheduleOpen,
        setOpenNow,
        triggerRef: triggerRef as any,
      }}
    >
      {children}
    </HoverCardContext.Provider>
  );
}

export const HoverCardTrigger = forwardRef<
  HTMLSpanElement,
  HoverCardTriggerProps
>(
  (
    {
      className,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      onPointerUp,
      ...props
    },
    ref,
  ) => {
    const ctx = useContext(HoverCardContext);
    if (!ctx) throw new Error("HoverCardTrigger must be inside HoverCard");

    const handleMouseEnter = (e: React.MouseEvent<HTMLSpanElement>) => {
      ctx.scheduleOpen(true);
      onMouseEnter?.(e);
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLSpanElement>) => {
      ctx.scheduleOpen(false);
      onMouseLeave?.(e);
    };

    return (
      <span
        ref={(el) => {
          (ctx.triggerRef as any).current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) (ref as any).current = el;
        }}
        tabIndex={0}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={chain(onFocus, () => ctx.scheduleOpen(true))}
        onBlur={chain(onBlur, () => ctx.scheduleOpen(false))}
        onPointerUp={chain(onPointerUp, (e) => {
          // There is no hover on a touch screen, so a tap opens the card
          if (e.pointerType === "touch") ctx.setOpenNow(true);
        })}
        className={cx("sora-hover-card__trigger", className)}
        {...props}
      />
    );
  },
);
HoverCardTrigger.displayName = "HoverCardTrigger";

export const HoverCardContent = forwardRef<
  HTMLDivElement,
  HoverCardContentProps
>(
  (
    {
      placement = "bottom-start",
      className,
      style: propStyle,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    ref,
  ) => {
    const ctx = useContext(HoverCardContext);
    if (!ctx) throw new Error("HoverCardContent must be inside HoverCard");

    const themeAttributes = useScopedThemeAttributes();
    const contentRef = useRef<HTMLDivElement | null>(null);

    const { style } = usePositioning(ctx.triggerRef, contentRef, {
      placement,
      offset: 8,
      enabled: ctx.open,
    });

    useEscapeKey(() => ctx.setOpenNow(false), ctx.open);
    useDismissableLayer(
      [ctx.triggerRef, contentRef],
      () => ctx.setOpenNow(false),
      ctx.open,
    );

    if (!ctx.open) return null;

    return (
      <Portal>
        <div
          {...themeAttributes}
          ref={(el) => {
            contentRef.current = el;
            if (typeof ref === "function") ref(el);
            else if (ref) (ref as any).current = el;
          }}
          onMouseEnter={(e) => {
            ctx.scheduleOpen(true);
            onMouseEnter?.(e);
          }}
          onMouseLeave={(e) => {
            ctx.scheduleOpen(false);
            onMouseLeave?.(e);
          }}
          style={{ ...style, ...propStyle }}
          className={cx("sora-hover-card__content", className)}
          {...props}
        />
      </Portal>
    );
  },
);
HoverCardContent.displayName = "HoverCardContent";
