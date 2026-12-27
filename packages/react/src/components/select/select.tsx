import {
  Children,
  createContext,
  useContext,
  useState,
  useRef,
  useId,
  useCallback,
  forwardRef,
  isValidElement,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  usePositioning,
  Portal,
  useEscapeKey,
  useDismissableLayer,
} from "@soraui/hooks";
import { ChevronDown, Check } from "../../utils/icons";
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
import type {
  SelectProps,
  SelectTriggerProps,
  SelectValueProps,
  SelectContentProps,
  SelectItemProps,
  SelectGroupProps,
  SelectLabelProps,
  SelectSeparatorProps,
} from "./select.types";

interface SelectContextValue {
  value: string;
  setValue: (value: string, label: string) => void;
  selectedLabel: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  disabled?: boolean;
  triggerRef: React.MutableRefObject<HTMLButtonElement | null>;
  focusRef: React.MutableRefObject<MenuFocus>;
  contentId: string;
  placeholder?: string | undefined;
}

/** Items are not mounted while the list is closed, so read the label from the JSX. */
function findItemLabel(node: ReactNode, value: string): string | undefined {
  let label: string | undefined;
  Children.forEach(node, (child) => {
    if (label !== undefined || !isValidElement(child)) return;
    const props = child.props as { value?: unknown; children?: ReactNode };
    if (child.type === SelectItem) {
      if (props.value === value && typeof props.children === "string") {
        label = props.children;
      }
      return;
    }
    label = findItemLabel(props.children, value);
  });
  return label;
}

const SelectContext = createContext<SelectContextValue | null>(null);

function useSelectContext() {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error("Select sub-components must be used within a <Select>");
  }
  return context;
}

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export function Select({
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  name,
  placeholder,
  children,
}: SelectProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [picked, setPicked] = useState({ value: "", label: "" });
  const isControlledValue = controlledValue !== undefined;
  const value = isControlledValue ? controlledValue : uncontrolledValue;
  const selectedLabel = value
    ? (findItemLabel(children, value) ??
      (picked.value === value ? picked.label : ""))
    : "";

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlledOpen = controlledOpen !== undefined;
  const open = isControlledOpen ? controlledOpen : uncontrolledOpen;

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const focusRef = useRef<MenuFocus>("first");
  const contentId = useId();

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (!isControlledOpen) setUncontrolledOpen(nextOpen);
      onOpenChange?.(nextOpen);
    },
    [isControlledOpen, onOpenChange],
  );

  const setValue = useCallback(
    (nextValue: string, nextLabel: string) => {
      if (!isControlledValue) setUncontrolledValue(nextValue);
      setPicked({ value: nextValue, label: nextLabel });
      onValueChange?.(nextValue);
      setOpen(false);
      triggerRef.current?.focus();
    },
    [isControlledValue, onValueChange, setOpen],
  );

  return (
    <SelectContext.Provider
      value={{
        value,
        setValue,
        selectedLabel,
        open,
        setOpen,
        disabled,
        triggerRef,
        focusRef,
        contentId,
        placeholder,
      }}
    >
      {children}
      {name && (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      )}
    </SelectContext.Provider>
  );
}

export const SelectTrigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ className, children, onClick, onKeyDown, ...props }, ref) => {
    const { open, setOpen, disabled, triggerRef, focusRef, contentId } =
      useSelectContext();

    const mergedRef = (node: HTMLButtonElement | null) => {
      (triggerRef as React.MutableRefObject<HTMLButtonElement | null>).current =
        node;
      if (typeof ref === "function") ref(node);
      else if (ref)
        (ref as React.MutableRefObject<HTMLButtonElement | null>).current =
          node;
    };

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      focusRef.current = focusForClick(e);
      setOpen(!open);
      onClick?.(e);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(e);
      const target = focusForKey(e.key);
      if (!target || open || disabled || e.defaultPrevented) return;
      e.preventDefault();
      focusRef.current = target;
      setOpen(true);
    };

    return (
      <button
        ref={mergedRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? contentId : undefined}
        disabled={disabled}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cx(
          "sora-select__trigger",
          open && "sora-select__trigger--open",
          disabled && "sora-select__trigger--disabled",
          className,
        )}
        {...props}
      >
        <span className="sora-select__trigger-content">{children}</span>
        <ChevronDown
          size={14}
          className="sora-select__icon"
          aria-hidden="true"
        />
      </button>
    );
  },
);
SelectTrigger.displayName = "SelectTrigger";

export const SelectValue = forwardRef<HTMLSpanElement, SelectValueProps>(
  ({ placeholder: propPlaceholder, className, ...props }, ref) => {
    const {
      value,
      selectedLabel,
      placeholder: contextPlaceholder,
    } = useSelectContext();
    const effectivePlaceholder =
      propPlaceholder ?? contextPlaceholder ?? "Select an option...";
    const display = selectedLabel || value || effectivePlaceholder;
    const isPlaceholder = !selectedLabel && !value;

    return (
      <span
        ref={ref}
        className={cx(
          "sora-select__value",
          isPlaceholder && "sora-select__value--placeholder",
          className,
        )}
        {...props}
      >
        {display}
      </span>
    );
  },
);
SelectValue.displayName = "SelectValue";

export const SelectContent = forwardRef<HTMLDivElement, SelectContentProps>(
  (
    {
      placement = "bottom-start",
      offset = 4,
      className,
      style: propStyle,
      onKeyDown,
      children,
      ...props
    },
    ref,
  ) => {
    const { open, setOpen, triggerRef, focusRef, contentId } =
      useSelectContext();
    const contentRef = useRef<HTMLDivElement | null>(null);

    const { style, actualPlacement } = usePositioning(triggerRef, contentRef, {
      placement,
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
      moveMenuFocus(e, contentRef.current, "option");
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
          role="listbox"
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          dir={dir}
          data-theme={scopedTheme}
          data-mode={scopedMode}
          data-docs-theme={scopedMode}
          style={{ ...style, ...propStyle }}
          className={cx(
            "sora-select__content",
            "sora-select__content--" + actualPlacement,
            className,
          )}
          {...props}
        >
          {children}
        </div>
        <OnMount
          run={() => focusMenu(contentRef.current, "option", focusRef.current)}
        />
      </Portal>
    );
  },
);
SelectContent.displayName = "SelectContent";

export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(
  (
    {
      value: itemValue,
      disabled,
      className,
      children,
      onClick,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const { value, setValue } = useSelectContext();
    const isSelected = value === itemValue;

    const labelText = typeof children === "string" ? children : itemValue;

    const handleSelect = () => {
      if (disabled) return;
      setValue(itemValue, labelText);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSelect();
      }
    };

    return (
      <div
        ref={ref}
        role="option"
        aria-selected={isSelected}
        aria-disabled={disabled ? "true" : undefined}
        tabIndex={disabled ? undefined : -1}
        onClick={chain(onClick, handleSelect)}
        onKeyDown={chain(onKeyDown, handleKeyDown)}
        className={cx(
          "sora-select__item",
          isSelected && "sora-select__item--selected",
          disabled && "sora-select__item--disabled",
          className,
        )}
        {...props}
      >
        <span className="sora-select__item-text">{children}</span>
        {isSelected && (
          <Check
            size={14}
            className="sora-select__item-indicator"
            aria-hidden="true"
          />
        )}
      </div>
    );
  },
);
SelectItem.displayName = "SelectItem";

export const SelectGroup = forwardRef<HTMLDivElement, SelectGroupProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      className={cx("sora-select__group", className)}
      {...props}
    >
      {children}
    </div>
  ),
);
SelectGroup.displayName = "SelectGroup";

export const SelectLabel = forwardRef<HTMLDivElement, SelectLabelProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cx("sora-select__label", className)} {...props}>
      {children}
    </div>
  ),
);
SelectLabel.displayName = "SelectLabel";

export const SelectSeparator = forwardRef<HTMLHRElement, SelectSeparatorProps>(
  ({ className, ...props }, ref) => (
    <hr
      ref={ref}
      role="separator"
      className={cx("sora-select__separator", className)}
      {...props}
    />
  ),
);
SelectSeparator.displayName = "SelectSeparator";
