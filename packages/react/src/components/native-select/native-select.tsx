import { forwardRef } from "react";
import { ChevronDown } from "../../utils/icons";
import { createPart, cx } from "../../utils/part";
import type {
  NativeSelectOptGroupProps,
  NativeSelectOptionProps,
  NativeSelectProps,
} from "./native-select.types";

export const NativeSelect = forwardRef<HTMLSelectElement, NativeSelectProps>(
  ({ size = "default", className, style, ...props }, ref) => (
    <span className={cx("sora-native-select", className)} style={style}>
      <select
        ref={ref}
        className={cx(
          "sora-native-select__control",
          size === "sm" && "sora-native-select__control--sm",
        )}
        {...props}
      />
      <ChevronDown
        size={16}
        className="sora-native-select__icon"
        aria-hidden="true"
      />
    </span>
  ),
);
NativeSelect.displayName = "NativeSelect";

export const NativeSelectOption = createPart<
  NativeSelectOptionProps,
  HTMLOptionElement
>("NativeSelectOption", "option", "sora-native-select__option");
export const NativeSelectOptGroup = createPart<
  NativeSelectOptGroupProps,
  HTMLOptGroupElement
>("NativeSelectOptGroup", "optgroup", "sora-native-select__option");
