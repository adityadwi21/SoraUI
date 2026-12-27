import {
  createContext,
  useContext,
  useState,
  useRef,
  useId,
  useCallback,
  forwardRef,
  isValidElement,
  type KeyboardEvent,
} from "react";
import {
  usePositioning,
  Portal,
  useEscapeKey,
  useDismissableLayer,
} from "@soraui/hooks";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import { cloneAsChild } from "../../utils/as-child";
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
  DropdownProps,
  DropdownTriggerProps,
  DropdownContentProps,
  DropdownItemProps,
  DropdownSeparatorProps,
  DropdownLabelProps,
} from "./dropdown.types";

interface DropdownContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  focusRef: React.MutableRefObject<MenuFocus>;
  contentId: string;
}

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdownContext() {
  const context = useContext(DropdownContext);
  if (!context) {
    throw new Error("Dropdown sub-components must be used within a <Dropdown>");
  }
  return context;
}

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export function Dropdown({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: DropdownProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const triggerRef = useRef<HTMLElement | null>(null);
  const focusRef = useRef<MenuFocus>("first");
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
    <DropdownContext.Provider
      value={{ open, setOpen, triggerRef, focusRef, contentId }}
    >
      {children}
    </DropdownContext.Provider>
  );
}

export const DropdownTrigger = forwardRef<HTMLElement, DropdownTriggerProps>(
  ({ asChild, children, className, onClick, onKeyDown, ...props }, ref) => {
    const { open, setOpen, triggerRef, focusRef, contentId } =
      useDropdownContext();

    const mergedRef = (node: HTMLElement | null) => {
      (triggerRef as React.MutableRefObject<HTMLElement | null>).current = node;
      if (typeof ref === "function") ref(node);
      else if (ref)
        (ref as React.MutableRefObject<HTMLElement | null>).current = node;
    };

    const handleClick = (e: React.MouseEvent<HTMLElement>) => {
      focusRef.current = focusForClick(e);
      setOpen(!open);
      onClick?.(e as React.MouseEvent<HTMLButtonElement>);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
      onKeyDown?.(e as KeyboardEvent<HTMLButtonElement>);
      const target = focusForKey(e.key);
      if (!target || open || e.defaultPrevented) return;
      e.preventDefault();
      focusRef.current = target;
      setOpen(true);
    };

    const triggerProps = {
      ref: mergedRef,
      "aria-haspopup": "menu" as const,
      "aria-expanded": open,
      "aria-controls": open ? contentId : undefined,
      onClick: handleClick,
      onKeyDown: handleKeyDown,
      className: cx("sora-dropdown__trigger", className),
      ...props,
    };

    if (asChild && isValidElement(children)) {
      return cloneAsChild(children, triggerProps);
    }

    return (
      <button type="button" {...triggerProps}>
        {children}
      </button>
    );
  },
);
DropdownTrigger.displayName = "DropdownTrigger";

export const DropdownContent = forwardRef<HTMLDivElement, DropdownContentProps>(
  (
    {
      placement = "bottom-start",
      align,
      offset = 6,
      className,
      style: propStyle,
      onKeyDown,
      children,
      ...props
    },
    ref,
  ) => {
    const { open, setOpen, triggerRef, focusRef, contentId } =
      useDropdownContext();
    const contentRef = useRef<HTMLDivElement | null>(null);

    // Support align="start" | "end" | "center" as alias for bottom-start / bottom-end
    const resolvedPlacement =
      align === "start"
        ? "bottom-start"
        : align === "end"
          ? "bottom-end"
          : align === "center"
            ? "bottom"
            : placement;

    const { style, actualPlacement } = usePositioning(triggerRef, contentRef, {
      placement: resolvedPlacement,
      offset,
      enabled: open,
    });

    useEscapeKey(() => {
      setOpen(false);
      triggerRef.current?.focus();
    }, open);

    useDismissableLayer(
      [triggerRef, contentRef],
      () => {
        returnFocus(contentRef.current, triggerRef.current);
        setOpen(false);
      },
      open,
    );

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.key === "Tab") {
        // The browser moves on from the trigger
        triggerRef.current?.focus();
        setOpen(false);
        return;
      }
      moveMenuFocus(e, contentRef.current, "menuitem");
    };

    const mergedRef = (node: HTMLDivElement | null) => {
      contentRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref)
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
    };

    const { dir } = useScopedThemeAttributes();

    if (!open) return null;

    const scopedTheme =
      triggerRef.current?.closest("[data-theme]")?.getAttribute("data-theme") ||
      undefined;
    const scopedMode =
      triggerRef.current?.closest("[data-mode]")?.getAttribute("data-mode") ||
      (typeof document !== "undefined"
        ? document.documentElement.getAttribute("data-docs-theme")
        : undefined) ||
      undefined;

    return (
      <Portal>
        <div
          ref={mergedRef}
          id={contentId}
          role="menu"
          aria-orientation="vertical"
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          dir={dir}
          data-theme={scopedTheme}
          data-mode={scopedMode}
          data-docs-theme={scopedMode}
          style={{ ...style, ...propStyle }}
          className={cx(
            "sora-dropdown__content",
            "sora-dropdown__content--" + actualPlacement,
            className,
          )}
          {...props}
        >
          {children}
        </div>
        <OnMount
          run={() =>
            focusMenu(contentRef.current, "menuitem", focusRef.current)
          }
        />
      </Portal>
    );
  },
);
DropdownContent.displayName = "DropdownContent";

export const DropdownItem = forwardRef<HTMLButtonElement, DropdownItemProps>(
  ({ disabled, destructive, className, children, onClick, ...props }, ref) => {
    const { setOpen, triggerRef } = useDropdownContext();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onClick?.(e);
      setOpen(false);
      triggerRef.current?.focus();
    };

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        disabled={disabled}
        tabIndex={-1}
        onClick={handleClick}
        className={cx(
          "sora-dropdown__item",
          destructive && "sora-dropdown__item--destructive",
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
DropdownItem.displayName = "DropdownItem";

export const DropdownSeparator = forwardRef<
  HTMLHRElement,
  DropdownSeparatorProps
>(({ className, ...props }, ref) => (
  <hr
    ref={ref}
    role="separator"
    className={cx("sora-dropdown__separator", className)}
    {...props}
  />
));
DropdownSeparator.displayName = "DropdownSeparator";

export const DropdownLabel = forwardRef<HTMLDivElement, DropdownLabelProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx("sora-dropdown__label", className)} {...props}>
      {children}
    </div>
  ),
);
DropdownLabel.displayName = "DropdownLabel";

export {
  MenuCheckboxItem as DropdownCheckboxItem,
  MenuGroup as DropdownGroup,
  MenuRadioGroup as DropdownRadioGroup,
  MenuRadioItem as DropdownRadioItem,
  MenuShortcut as DropdownShortcut,
  MenuSub as DropdownSub,
  MenuSubContent as DropdownSubContent,
  MenuSubTrigger as DropdownSubTrigger,
};
