import {
  createContext,
  forwardRef,
  useContext,
  useState,
  type KeyboardEvent,
} from "react";
import { useDirection } from "@soraui/hooks";
import { chain } from "../../utils/events";
import { cx } from "../../utils/part";
import { Toggle } from "../toggle/toggle";
import type { ToggleSize, ToggleVariant } from "../toggle/toggle.types";
import type {
  ToggleGroupItemProps,
  ToggleGroupProps,
} from "./toggle-group.types";

interface ToggleGroupContextValue {
  value: string[];
  toggle: (value: string) => void;
  variant: ToggleVariant;
  size: ToggleSize;
  disabled: boolean;
}

const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

const toArray = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value : value ? [value] : [];

export const ToggleGroup = forwardRef<HTMLDivElement, ToggleGroupProps>(
  (
    {
      type = "single",
      value: controlledValue,
      defaultValue,
      onValueChange,
      variant = "default",
      size = "default",
      spacing = 0,
      orientation = "horizontal",
      disabled = false,
      className,
      style,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const { resolveArrowKey } = useDirection();
    const [uncontrolledValue, setUncontrolledValue] = useState(() =>
      toArray(defaultValue),
    );
    const value =
      controlledValue === undefined
        ? uncontrolledValue
        : toArray(controlledValue);

    const toggle = (item: string) => {
      const isOn = value.includes(item);
      const others = type === "multiple" ? value.filter((v) => v !== item) : [];
      const next = isOn ? others : [...others, item];
      setUncontrolledValue(next);
      (onValueChange as ((value: string | string[]) => void) | undefined)?.(
        type === "multiple" ? next : (next[0] ?? ""),
      );
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      const items = Array.from(
        e.currentTarget.querySelectorAll<HTMLButtonElement>(
          "button:not(:disabled)",
        ),
      );
      const index = items.indexOf(document.activeElement as HTMLButtonElement);
      if (index === -1) return;
      const direction =
        orientation === "horizontal"
          ? resolveArrowKey(e)
          : { ArrowDown: "next", ArrowUp: "prev" }[e.key];
      let next: number;
      if (direction === "next") next = (index + 1) % items.length;
      else if (direction === "prev")
        next = (index - 1 + items.length) % items.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = items.length - 1;
      else return;
      e.preventDefault();
      items[next]!.focus();
    };

    return (
      <ToggleGroupContext.Provider
        value={{ value, toggle, variant, size, disabled }}
      >
        <div
          ref={ref}
          role="group"
          onKeyDown={chain(onKeyDown, handleKeyDown)}
          className={cx(
            "sora-toggle-group",
            `sora-toggle-group--${orientation}`,
            spacing === 0 && "sora-toggle-group--joined",
            className,
          )}
          style={{ gap: `${spacing * 0.25}rem`, ...style }}
          {...props}
        />
      </ToggleGroupContext.Provider>
    );
  },
);
ToggleGroup.displayName = "ToggleGroup";

export const ToggleGroupItem = forwardRef<
  HTMLButtonElement,
  ToggleGroupItemProps
>(({ value, disabled, ...props }, ref) => {
  const group = useContext(ToggleGroupContext);
  if (!group) throw new Error("ToggleGroupItem must be inside ToggleGroup");
  return (
    <Toggle
      ref={ref}
      variant={group.variant}
      size={group.size}
      disabled={disabled || group.disabled}
      pressed={group.value.includes(value)}
      onPressedChange={() => group.toggle(value)}
      {...props}
    />
  );
});
ToggleGroupItem.displayName = "ToggleGroupItem";
