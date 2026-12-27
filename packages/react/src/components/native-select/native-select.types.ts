import type {
  OptgroupHTMLAttributes,
  OptionHTMLAttributes,
  SelectHTMLAttributes,
} from "react";

export interface NativeSelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "size"
> {
  size?: "sm" | "default";
}
export interface NativeSelectOptionProps extends OptionHTMLAttributes<HTMLOptionElement> {}
export interface NativeSelectOptGroupProps extends OptgroupHTMLAttributes<HTMLOptGroupElement> {}
