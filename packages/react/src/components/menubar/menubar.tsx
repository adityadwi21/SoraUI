import {
  createContext,
  useContext,
  useState,
  useRef,
  forwardRef,
  type HTMLAttributes,
  type KeyboardEvent,
} from "react";
import {
  usePositioning,
  Portal,
  useDirection,
  useDismissableLayer,
  useEscapeKey,
} from "@soraui/hooks";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import { chain } from "../../utils/events";
import { OnMount, returnFocus } from "../../utils/focus";
import {
  focusForClick,
  focusForKey,
  focusMenu,
  moveMenuFocus,
  type MenuFocus,
} from "../../utils/menu";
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
import type {
  MenubarProps,
  MenubarMenuProps,
  MenubarTriggerProps,
  MenubarContentProps,
  MenubarItemProps,
} from "./menubar.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

interface MenuContextValue {
  open: boolean;
  setOpen: (v: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
  focusRef: React.MutableRefObject<MenuFocus>;
}

const MenuContext = createContext<MenuContextValue | null>(null);

export const Menubar = forwardRef<HTMLDivElement, MenubarProps>(
  ({ className, onKeyDown, ...props }, ref) => {
    const { resolveArrowKey } = useDirection();

    // Also receives the keys pressed in an open menu, through React's tree
    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      const direction = resolveArrowKey(e);
      if (!direction || e.defaultPrevented) return;
      const triggers = Array.from(
        e.currentTarget.querySelectorAll<HTMLButtonElement>(
          '[aria-haspopup="menu"]:not([disabled])',
        ),
      );
      const isOpen = (el: Element) =>
        el.getAttribute("aria-expanded") === "true";
      const index = triggers.findIndex(
        (el) => el === document.activeElement || isOpen(el),
      );
      if (index === -1) return;
      e.preventDefault();
      const step = direction === "next" ? 1 : -1;
      const next =
        triggers[(index + step + triggers.length) % triggers.length]!;
      next.focus();
      // With a menu open, its neighbour opens in its place
      if (isOpen(triggers[index]!) && next !== triggers[index]) next.click();
    };

    return (
      <div
        ref={ref}
        role="menubar"
        onKeyDown={chain(onKeyDown, handleKeyDown)}
        className={cx("sora-menubar", className)}
        {...props}
      />
    );
  },
);
Menubar.displayName = "Menubar";

export const MenubarMenu = ({ children }: MenubarMenuProps) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const focusRef = useRef<MenuFocus>("first");

  return (
    <MenuContext.Provider
      value={{ open, setOpen, triggerRef: triggerRef as any, focusRef }}
    >
      <div className="sora-menubar__menu">{children}</div>
    </MenuContext.Provider>
  );
};
MenubarMenu.displayName = "MenubarMenu";

export const MenubarTrigger = forwardRef<
  HTMLButtonElement,
  MenubarTriggerProps
>(({ className, onClick, onKeyDown, ...props }, ref) => {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("MenubarTrigger must be inside MenubarMenu");

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    ctx.focusRef.current = focusForClick(e);
    ctx.setOpen(!ctx.open);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const target = focusForKey(e.key);
    if (!target || ctx.open) return;
    e.preventDefault();
    ctx.focusRef.current = target;
    ctx.setOpen(true);
  };

  return (
    <button
      ref={(el) => {
        (ctx.triggerRef as any).current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) (ref as any).current = el;
      }}
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={ctx.open}
      onClick={chain(onClick, handleClick)}
      onKeyDown={chain(onKeyDown, handleKeyDown)}
      className={cx(
        "sora-menubar__trigger",
        ctx.open && "sora-menubar__trigger--open",
        className,
      )}
      {...props}
    />
  );
});
MenubarTrigger.displayName = "MenubarTrigger";

export const MenubarContent = forwardRef<HTMLDivElement, MenubarContentProps>(
  ({ className, style: propStyle, onKeyDown, children, ...props }, ref) => {
    const ctx = useContext(MenuContext);
    if (!ctx) throw new Error("MenubarContent must be inside MenubarMenu");

    const themeAttributes = useScopedThemeAttributes();
    const contentRef = useRef<HTMLDivElement | null>(null);

    const { style } = usePositioning(ctx.triggerRef, contentRef, {
      placement: "bottom-start",
      offset: 4,
      enabled: ctx.open,
    });

    const close = () => {
      returnFocus(contentRef.current, ctx.triggerRef.current);
      ctx.setOpen(false);
    };
    useDismissableLayer([ctx.triggerRef, contentRef], close, ctx.open);
    useEscapeKey(close, ctx.open);

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      // Already used, for example to open a submenu
      if (e.defaultPrevented) return;
      // Tab continues after the trigger; the Menubar opens the next menu
      if (["Tab", "ArrowLeft", "ArrowRight"].includes(e.key)) close();
      else moveMenuFocus(e, contentRef.current, "menuitem");
    };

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
          role="menu"
          tabIndex={-1}
          onKeyDown={chain(onKeyDown, handleKeyDown)}
          style={{ ...style, ...propStyle }}
          className={cx("sora-menubar__content", className)}
          {...props}
        >
          {children}
        </div>
        <OnMount
          run={() =>
            focusMenu(contentRef.current, "menuitem", ctx.focusRef.current)
          }
        />
      </Portal>
    );
  },
);
MenubarContent.displayName = "MenubarContent";

export const MenubarItem = forwardRef<HTMLDivElement, MenubarItemProps>(
  ({ disabled, className, onClick, onKeyDown, ...props }, ref) => {
    const ctx = useContext(MenuContext);

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (disabled) return;
      ctx?.triggerRef.current?.focus();
      onClick?.(e);
      ctx?.setOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      e.currentTarget.click();
    };

    return (
      <div
        ref={ref}
        role="menuitem"
        tabIndex={-1}
        aria-disabled={disabled || undefined}
        onClick={handleClick}
        onKeyDown={chain(onKeyDown, handleKeyDown)}
        className={cx(
          "sora-menubar__item",
          disabled && "sora-menubar__item--disabled",
          className,
        )}
        {...props}
      />
    );
  },
);
MenubarItem.displayName = "MenubarItem";

export const MenubarSeparator = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="separator"
    className={cx("sora-menubar__separator", className)}
    {...props}
  />
));
MenubarSeparator.displayName = "MenubarSeparator";

export {
  MenuCheckboxItem as MenubarCheckboxItem,
  MenuGroup as MenubarGroup,
  MenuRadioGroup as MenubarRadioGroup,
  MenuRadioItem as MenubarRadioItem,
  MenuShortcut as MenubarShortcut,
  MenuSub as MenubarSub,
  MenuSubContent as MenubarSubContent,
  MenuSubTrigger as MenubarSubTrigger,
};
