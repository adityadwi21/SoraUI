import {
  forwardRef,
  useState,
  useRef,
  createContext,
  useContext,
  type KeyboardEvent,
} from "react";
import {
  usePositioning,
  Portal,
  useDismissableLayer,
  useEscapeKey,
} from "@soraui/hooks";
import { ChevronDown } from "../../utils/icons";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import { chain } from "../../utils/events";
import { getTabbable, handleEdgeTab, returnFocus } from "../../utils/focus";
import type {
  NavigationMenuProps,
  NavigationMenuListProps,
  NavigationMenuItemProps,
  NavigationMenuTriggerProps,
  NavigationMenuContentProps,
} from "./navigation-menu.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

interface NavItemContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
  contentRef: React.MutableRefObject<HTMLDivElement | null>;
}

const NavItemContext = createContext<NavItemContextValue | null>(null);

export const NavigationMenu = forwardRef<HTMLElement, NavigationMenuProps>(
  ({ className, children, ...props }, ref) => (
    <nav ref={ref} className={cx("sora-nav-menu", className)} {...props}>
      {children}
    </nav>
  ),
);
NavigationMenu.displayName = "NavigationMenu";

export const NavigationMenuList = forwardRef<
  HTMLUListElement,
  NavigationMenuListProps
>(({ className, ...props }, ref) => (
  <ul ref={ref} className={cx("sora-nav-menu__list", className)} {...props} />
));
NavigationMenuList.displayName = "NavigationMenuList";

export const NavigationMenuItem = forwardRef<
  HTMLLIElement,
  NavigationMenuItemProps
>(({ className, children, ...props }, ref) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  return (
    <NavItemContext.Provider
      value={{ open, setOpen, triggerRef: triggerRef as any, contentRef }}
    >
      <li ref={ref} className={cx("sora-nav-menu__item", className)} {...props}>
        {children}
      </li>
    </NavItemContext.Provider>
  );
});
NavigationMenuItem.displayName = "NavigationMenuItem";

export const NavigationMenuTrigger = forwardRef<
  HTMLButtonElement,
  NavigationMenuTriggerProps
>(({ className, children, onClick, onKeyDown, ...props }, ref) => {
  const ctx = useContext(NavItemContext);
  if (!ctx)
    throw new Error("NavigationMenuTrigger must be within NavigationMenuItem");

  // The content is in a portal, but comes right after the trigger
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const enters = e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey);
    const first = enters && getTabbable(ctx.contentRef.current)[0];
    if (!first) return;
    e.preventDefault();
    first.focus();
  };

  return (
    <button
      ref={(el) => {
        (ctx.triggerRef as any).current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) (ref as any).current = el;
      }}
      type="button"
      aria-expanded={ctx.open}
      onClick={chain(onClick, () => ctx.setOpen(!ctx.open))}
      onKeyDown={chain(onKeyDown, handleKeyDown)}
      className={cx(
        "sora-nav-menu__trigger",
        ctx.open && "sora-nav-menu__trigger--open",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <span className="sora-nav-menu__icon" aria-hidden="true">
        <ChevronDown size={14} />
      </span>
    </button>
  );
});
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";

export const NavigationMenuContent = forwardRef<
  HTMLDivElement,
  NavigationMenuContentProps
>(({ className, style: propStyle, onKeyDown, ...props }, ref) => {
  const ctx = useContext(NavItemContext);
  if (!ctx)
    throw new Error("NavigationMenuContent must be within NavigationMenuItem");

  const themeAttributes = useScopedThemeAttributes();
  const { contentRef } = ctx;

  const { style } = usePositioning(ctx.triggerRef, contentRef, {
    placement: "bottom-start",
    offset: 8,
    enabled: ctx.open,
  });

  const close = () => {
    returnFocus(contentRef.current, ctx.triggerRef.current);
    ctx.setOpen(false);
  };
  useDismissableLayer([ctx.triggerRef, contentRef], close, ctx.open);
  useEscapeKey(close, ctx.open);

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
        onKeyDown={chain(onKeyDown, (e) =>
          handleEdgeTab(e, ctx.triggerRef.current, close),
        )}
        style={{ ...style, ...propStyle }}
        className={cx("sora-nav-menu__content", className)}
        {...props}
      />
    </Portal>
  );
});
NavigationMenuContent.displayName = "NavigationMenuContent";
