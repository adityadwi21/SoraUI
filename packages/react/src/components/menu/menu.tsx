/**
 * Parts that Dropdown, ContextMenu and Menubar share. Each of them exports
 * these under its own name, such as DropdownSub.
 */
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Check, ChevronRight } from "../../utils/icons";
import {
  Portal,
  useDirection,
  useDismissableLayer,
  useEscapeKey,
  usePositioning,
} from "@soraui/hooks";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import { chain } from "../../utils/events";
import { OnMount } from "../../utils/focus";
import { focusMenu, moveMenuFocus } from "../../utils/menu";
import { createPart, cx } from "../../utils/part";
import type {
  MenuCheckboxItemProps,
  MenuGroupProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuShortcutProps,
  MenuSubContentProps,
  MenuSubProps,
  MenuSubTriggerProps,
} from "./menu.types";

export const MenuGroup = createPart<MenuGroupProps, HTMLDivElement>(
  "MenuGroup",
  "div",
  "sora-menu__group",
  {},
  { role: "group" },
);
export const MenuShortcut = createPart<MenuShortcutProps, HTMLSpanElement>(
  "MenuShortcut",
  "span",
  "sora-menu__shortcut",
);

export const MenuCheckboxItem = forwardRef<
  HTMLButtonElement,
  MenuCheckboxItemProps
>(
  (
    {
      checked = false,
      onCheckedChange,
      className,
      onClick,
      children,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      tabIndex={-1}
      onClick={chain(onClick, () => onCheckedChange?.(!checked))}
      className={cx("sora-menu__item sora-menu__item--inset", className)}
      {...props}
    >
      {checked && (
        <Check size={14} className="sora-menu__check" aria-hidden="true" />
      )}
      {children}
    </button>
  ),
);
MenuCheckboxItem.displayName = "MenuCheckboxItem";

const MenuRadioContext = createContext<{
  value: string | undefined;
  onSelect: (value: string) => void;
} | null>(null);

export const MenuRadioGroup = forwardRef<HTMLDivElement, MenuRadioGroupProps>(
  ({ value, onValueChange, className, ...props }, ref) => (
    <MenuRadioContext.Provider
      value={{ value, onSelect: (next) => onValueChange?.(next) }}
    >
      <div
        ref={ref}
        role="group"
        className={cx("sora-menu__group", className)}
        {...props}
      />
    </MenuRadioContext.Provider>
  ),
);
MenuRadioGroup.displayName = "MenuRadioGroup";

export const MenuRadioItem = forwardRef<HTMLButtonElement, MenuRadioItemProps>(
  ({ value, className, onClick, children, ...props }, ref) => {
    const group = useContext(MenuRadioContext);
    const checked = group?.value === value;
    return (
      <button
        ref={ref}
        type="button"
        role="menuitemradio"
        aria-checked={checked}
        tabIndex={-1}
        onClick={chain(onClick, () => group?.onSelect(value))}
        className={cx("sora-menu__item sora-menu__item--inset", className)}
        {...props}
      >
        {checked && (
          <span
            className="sora-menu__check sora-menu__check--radio"
            aria-hidden="true"
          />
        )}
        {children}
      </button>
    );
  },
);
MenuRadioItem.displayName = "MenuRadioItem";

interface MenuSubContextValue {
  open: boolean;
  contentId: string;
  triggerRef: React.MutableRefObject<HTMLButtonElement | null>;
  /** Whether the first item gets the focus, as when a key opened the menu. */
  focusFirst: React.MutableRefObject<boolean>;
  setOpen: (open: boolean) => void;
  /** Opens or closes after a moment, so the pointer can cross a gap. */
  schedule: (open: boolean) => void;
}

const MenuSubContext = createContext<MenuSubContextValue | null>(null);

function useMenuSub() {
  const context = useContext(MenuSubContext);
  if (!context) throw new Error("This part must be inside a submenu");
  return context;
}

export function MenuSub({ children }: MenuSubProps) {
  const [open, setOpenState] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const focusFirst = useRef(false);
  const contentId = useId();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const setOpen = (next: boolean) => {
    clearTimeout(timer.current);
    setOpenState(next);
  };
  const schedule = (next: boolean) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpenState(next), next ? 80 : 250);
  };

  return (
    <MenuSubContext.Provider
      value={{ open, contentId, triggerRef, focusFirst, setOpen, schedule }}
    >
      {children}
    </MenuSubContext.Provider>
  );
}

/** A touch opens the submenu with a tap; only a mouse can hover. */
const onMouse = (run: () => void) => (e: PointerEvent) => {
  if (e.pointerType === "mouse") run();
};

export const MenuSubTrigger = forwardRef<
  HTMLButtonElement,
  MenuSubTriggerProps
>(
  (
    {
      className,
      onClick,
      onKeyDown,
      onPointerEnter,
      onPointerLeave,
      children,
      ...props
    },
    ref,
  ) => {
    const { open, contentId, triggerRef, focusFirst, setOpen, schedule } =
      useMenuSub();
    const { resolveArrowKey } = useDirection();

    const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
      if (resolveArrowKey(e) !== "next") return;
      e.preventDefault();
      focusFirst.current = true;
      setOpen(true);
    };

    return (
      <button
        ref={(el) => {
          triggerRef.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        }}
        type="button"
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? contentId : undefined}
        tabIndex={-1}
        onClick={chain(onClick, (e) => {
          focusFirst.current = e.detail === 0;
          setOpen(true);
        })}
        onKeyDown={chain(onKeyDown, handleKeyDown)}
        onPointerEnter={chain(
          onPointerEnter,
          onMouse(() => {
            focusFirst.current = false;
            schedule(true);
          }),
        )}
        onPointerLeave={chain(
          onPointerLeave,
          onMouse(() => schedule(false)),
        )}
        className={cx("sora-menu__item", className)}
        {...props}
      >
        {children}
        <ChevronRight
          size={14}
          className="sora-menu__arrow"
          aria-hidden="true"
        />
      </button>
    );
  },
);
MenuSubTrigger.displayName = "MenuSubTrigger";

export const MenuSubContent = forwardRef<HTMLDivElement, MenuSubContentProps>(
  (props, ref) =>
    useMenuSub().open ? <MenuSubPanel {...props} ref={ref} /> : null,
);
MenuSubContent.displayName = "MenuSubContent";

const MenuSubPanel = forwardRef<HTMLDivElement, MenuSubContentProps>(
  (
    {
      className,
      style: propStyle,
      onKeyDown,
      onPointerEnter,
      onPointerLeave,
      children,
      ...props
    },
    ref,
  ) => {
    const { contentId, triggerRef, focusFirst, setOpen, schedule } =
      useMenuSub();
    const themeAttributes = useScopedThemeAttributes();
    const contentRef = useRef<HTMLDivElement | null>(null);
    const { isRtl, resolveArrowKey } = useDirection();
    const { style } = usePositioning(triggerRef, contentRef, {
      placement: isRtl(triggerRef.current) ? "left-start" : "right-start",
      offset: 4,
      enabled: true,
    });

    const close = () => {
      triggerRef.current?.focus();
      setOpen(false);
    };
    useEscapeKey(close);
    useDismissableLayer([triggerRef, contentRef], () => setOpen(false));

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      // The menu around it closes on Tab. It must not act on other keys.
      if (e.key === "Tab") return;
      e.stopPropagation();
      if (e.defaultPrevented) return;
      if (resolveArrowKey(e) === "prev") {
        e.preventDefault();
        close();
      } else moveMenuFocus(e, contentRef.current, "menuitem");
    };

    return (
      <Portal>
        <div
          {...themeAttributes}
          ref={(el) => {
            contentRef.current = el;
            if (typeof ref === "function") ref(el);
            else if (ref) ref.current = el;
          }}
          id={contentId}
          role="menu"
          tabIndex={-1}
          onKeyDown={chain(onKeyDown, handleKeyDown)}
          onPointerEnter={chain(
            onPointerEnter,
            onMouse(() => schedule(true)),
          )}
          onPointerLeave={chain(
            onPointerLeave,
            onMouse(() => schedule(false)),
          )}
          style={{ ...style, ...propStyle }}
          className={cx("sora-menu__content", className)}
          {...props}
        >
          {children}
        </div>
        <OnMount
          run={() => {
            if (focusFirst.current)
              focusMenu(contentRef.current, "menuitem", "first");
          }}
        />
      </Portal>
    );
  },
);
MenuSubPanel.displayName = "MenuSubPanel";
