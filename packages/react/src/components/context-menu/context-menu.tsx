import {
  createContext,
  useContext,
  useState,
  useRef,
  useCallback,
  useEffect,
  forwardRef,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { Portal, useDismissableLayer, useEscapeKey } from "@soraui/hooks";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import { chain } from "../../utils/events";
import { OnMount } from "../../utils/focus";
import { focusMenu, moveMenuFocus } from "../../utils/menu";
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
} from "../menu/menu";
import { createPart } from "../../utils/part";
import type {
  ContextMenuProps,
  ContextMenuTriggerProps,
  ContextMenuContentProps,
  ContextMenuItemProps,
  ContextMenuLabelProps,
  ContextMenuSeparatorProps,
} from "./context-menu.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

interface ContextMenuCtxValue {
  open: boolean;
  position: { x: number; y: number };
  openAt: (position: { x: number; y: number }) => void;
  close: () => void;
}

const LONG_PRESS_MS = 500;
/** A finger that moves further than this is scrolling, not pressing */
const LONG_PRESS_SLOP = 10;

const ContextMenuCtx = createContext<ContextMenuCtxValue | null>(null);

export function ContextMenu({ children }: ContextMenuProps) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const previousFocusRef = useRef<Element | null>(null);

  const openAt = (next: { x: number; y: number }) => {
    if (!open) previousFocusRef.current = document.activeElement;
    setPosition(next);
    setOpen(true);
  };

  const close = () => {
    (previousFocusRef.current as HTMLElement | null)?.focus?.({
      preventScroll: true,
    });
    setOpen(false);
  };

  return (
    <ContextMenuCtx.Provider value={{ open, position, openAt, close }}>
      {children}
    </ContextMenuCtx.Provider>
  );
}

export const ContextMenuTrigger = forwardRef<
  HTMLDivElement,
  ContextMenuTriggerProps
>(
  (
    {
      onContextMenu,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onTouchEnd,
      className,
      ...props
    },
    ref,
  ) => {
    const ctx = useContext(ContextMenuCtx);
    if (!ctx) throw new Error("ContextMenuTrigger must be inside ContextMenu");

    // iOS Safari has no `contextmenu` event, so a long press is timed here
    const press = useRef<{ x: number; y: number; timer: number } | null>(null);
    const openedByPress = useRef(false);

    const cancelPress = () => {
      if (press.current) clearTimeout(press.current.timer);
      press.current = null;
    };
    useEffect(() => cancelPress, []);

    const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
      cancelPress();
      openedByPress.current = false;
      if (e.pointerType !== "touch" || !e.isPrimary) return;
      // A long press in a text field selects text
      if ((e.target as Element).closest("input, textarea, [contenteditable]"))
        return;
      const at = { x: e.clientX, y: e.clientY };
      const timer = window.setTimeout(() => {
        press.current = null;
        openedByPress.current = true;
        ctx.openAt(at);
      }, LONG_PRESS_MS);
      press.current = { ...at, timer };
    };

    const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!press.current) return;
      const { x, y } = press.current;
      if (Math.hypot(e.clientX - x, e.clientY - y) > LONG_PRESS_SLOP)
        cancelPress();
    };

    const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
      // Lifting the finger must not click what is under it
      if (openedByPress.current) e.preventDefault();
      openedByPress.current = false;
    };

    const handleContextMenu = (e: ReactMouseEvent<HTMLDivElement>) => {
      e.preventDefault();
      cancelPress();
      ctx.openAt({ x: e.clientX, y: e.clientY });
      onContextMenu?.(e);
    };

    return (
      <div
        ref={ref}
        onContextMenu={handleContextMenu}
        onPointerDown={chain(onPointerDown, handlePointerDown)}
        onPointerMove={chain(onPointerMove, handlePointerMove)}
        onPointerUp={chain(onPointerUp, cancelPress)}
        onPointerCancel={chain(onPointerCancel, cancelPress)}
        onTouchEnd={chain(onTouchEnd, handleTouchEnd)}
        className={cx("sora-context-menu__trigger", className)}
        {...props}
      />
    );
  },
);
ContextMenuTrigger.displayName = "ContextMenuTrigger";

export const ContextMenuContent = forwardRef<
  HTMLDivElement,
  ContextMenuContentProps
>(({ className, style, onKeyDown, children, ...props }, ref) => {
  const ctx = useContext(ContextMenuCtx);
  if (!ctx) throw new Error("ContextMenuContent must be inside ContextMenu");

  const themeAttributes = useScopedThemeAttributes();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const { x, y } = ctx.position;

  // Near the bottom the menu opens upwards; it always stays in the viewport
  const placeMenu = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el) return;
      const { width, height } = el.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      if (x + width > clientWidth - 8 && clientWidth > 0) {
        el.style.left = `${Math.max(8, clientWidth - width - 8)}px`;
      }
      if (y + height > clientHeight - 8 && clientHeight > 0) {
        const top = y - height >= 8 ? y - height : clientHeight - height - 8;
        el.style.top = `${Math.max(8, top)}px`;
      }
    },
    [x, y],
  );

  useDismissableLayer(menuRef, ctx.close, ctx.open);
  useEscapeKey(ctx.close, ctx.open);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      ctx.close();
    } else moveMenuFocus(e, menuRef.current, "menuitem");
  };

  if (!ctx.open) return null;

  return (
    <Portal>
      <div
        {...themeAttributes}
        ref={(el) => {
          menuRef.current = el;
          placeMenu(el);
          if (typeof ref === "function") ref(el);
          else if (ref) (ref as any).current = el;
        }}
        role="menu"
        tabIndex={-1}
        onKeyDown={chain(onKeyDown, handleKeyDown)}
        style={{
          position: "fixed",
          left: `${x}px`,
          top: `${y}px`,
          zIndex: 9999,
          ...style,
        }}
        className={cx("sora-context-menu__content", className)}
        {...props}
      >
        {children}
      </div>
      <OnMount run={() => focusMenu(menuRef.current, "menuitem", "menu")} />
    </Portal>
  );
});
ContextMenuContent.displayName = "ContextMenuContent";

export const ContextMenuItem = forwardRef<HTMLDivElement, ContextMenuItemProps>(
  ({ disabled, destructive, className, onClick, onKeyDown, ...props }, ref) => {
    const ctx = useContext(ContextMenuCtx);

    const handleClick = (e: ReactMouseEvent<HTMLDivElement>) => {
      if (disabled) return;
      ctx?.close();
      onClick?.(e);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        ctx?.close();
        onClick?.(e as any);
      }
      onKeyDown?.(e);
    };

    return (
      <div
        ref={ref}
        role="menuitem"
        tabIndex={-1}
        aria-disabled={disabled || undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cx(
          "sora-context-menu__item",
          disabled && "sora-context-menu__item--disabled",
          destructive && "sora-context-menu__item--destructive",
          className,
        )}
        {...props}
      />
    );
  },
);
ContextMenuItem.displayName = "ContextMenuItem";

export const ContextMenuLabel = createPart<
  ContextMenuLabelProps,
  HTMLDivElement
>("ContextMenuLabel", "div", "sora-context-menu__label");
export const ContextMenuSeparator = createPart<
  ContextMenuSeparatorProps,
  HTMLDivElement
>(
  "ContextMenuSeparator",
  "div",
  "sora-context-menu__separator",
  {},
  { role: "separator" },
);

export {
  MenuCheckboxItem as ContextMenuCheckboxItem,
  MenuGroup as ContextMenuGroup,
  MenuRadioGroup as ContextMenuRadioGroup,
  MenuRadioItem as ContextMenuRadioItem,
  MenuShortcut as ContextMenuShortcut,
  MenuSub as ContextMenuSub,
  MenuSubContent as ContextMenuSubContent,
  MenuSubTrigger as ContextMenuSubTrigger,
};
