import {
  useState,
  useEffect,
  useLayoutEffect,
  useId,
  useRef,
  forwardRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  Portal,
  useEscapeKey,
  useFocusTrap,
  useScrollLock,
} from "@soraui/hooks";
import { useScopedThemeAttributes } from "../../theme/theme-scope";
import type {
  CommandPaletteProps,
  CommandItemProps,
} from "./command-palette.types";

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export function CommandPalette({
  open: controlledOpen,
  onOpenChange,
  placeholder = "Type a command or search...",
  children,
}: CommandPaletteProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = (val: boolean) => {
    if (!isControlled) setUncontrolledOpen(val);
    onOpenChange?.(val);
  };

  useEscapeKey(() => setOpen(false), isOpen);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const handleGlobalKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(!isOpen);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  });

  if (!isOpen) return null;

  return (
    <Portal>
      <CommandPalettePanel
        placeholder={placeholder}
        onClose={() => setOpen(false)}
      >
        {children}
      </CommandPalettePanel>
    </Portal>
  );
}

/** Mounted only while open, so the query starts empty every time. */
function CommandPalettePanel({
  placeholder,
  onClose,
  children,
}: {
  placeholder: string;
  onClose: () => void;
  children?: ReactNode;
}) {
  const themeAttributes = useScopedThemeAttributes();
  const dialogRef = useFocusTrap(true);
  useScrollLock();
  const listRef = useRef<HTMLDivElement | null>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string>();
  const [isEmpty, setIsEmpty] = useState(false);

  const getItems = () =>
    Array.from(
      listRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [],
    );
  const getEnabledItems = () =>
    getItems().filter(
      (item) => !item.hidden && item.getAttribute("aria-disabled") !== "true",
    );

  // Items can be wrapped in any markup, so they are matched on rendered text.
  const syncItems = () => {
    const needle = query.trim().toLowerCase();
    const items = getItems();
    for (const item of items) {
      item.hidden = !(item.textContent ?? "").toLowerCase().includes(needle);
    }
    setIsEmpty(needle !== "" && items.every((item) => item.hidden));

    const enabled = getEnabledItems();
    const active = enabled.find((item) => item.id === activeId) ?? enabled[0];
    for (const item of items) {
      item.setAttribute("aria-selected", String(item === active));
    }
    setActiveId(active?.id);
  };
  // Runs after every render because the children may have changed
  useLayoutEffect(syncItems);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    const items = getEnabledItems();
    if (items.length === 0) return;
    const index = items.findIndex((item) => item.id === activeId);

    if (e.key === "Enter") {
      e.preventDefault();
      items[index]?.click();
      return;
    }
    let next: HTMLElement | undefined;
    if (e.key === "ArrowDown") next = items[(index + 1) % items.length];
    else if (e.key === "ArrowUp")
      next = items[(index - 1 + items.length) % items.length];
    if (!next) return;
    e.preventDefault();
    setActiveId(next.id);
    next.scrollIntoView?.({ block: "nearest" });
  };

  return (
    <div
      {...themeAttributes}
      className="sora-command-palette__backdrop"
      onClick={onClose}
    >
      <div
        ref={(el) => {
          dialogRef.current = el;
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="sora-command-palette__dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sora-command-palette__header">
          <input
            type="text"
            role="combobox"
            autoFocus
            autoComplete="off"
            aria-label={placeholder}
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={activeId}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="sora-command-palette__input"
          />
        </div>
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Commands"
          className="sora-command-palette__list"
        >
          {children}
        </div>
        {isEmpty && (
          <div role="status" className="sora-command-palette__empty">
            No results found.
          </div>
        )}
      </div>
    </div>
  );
}

export const CommandItem = forwardRef<HTMLDivElement, CommandItemProps>(
  ({ onSelect, disabled = false, className, onClick, ...props }, ref) => {
    const itemId = useId();
    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (disabled) return;
      onClick?.(e);
      onSelect?.();
    };

    return (
      <div
        ref={ref}
        id={itemId}
        role="option"
        aria-disabled={disabled || undefined}
        onClick={handleClick}
        className={cx(
          "sora-command-palette__item",
          disabled && "sora-command-palette__item--disabled",
          className,
        )}
        {...props}
      />
    );
  },
);
CommandItem.displayName = "CommandItem";
