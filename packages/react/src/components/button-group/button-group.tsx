import { createPart } from "../../utils/part";
import type {
  ButtonGroupProps,
  ButtonGroupSeparatorProps,
  ButtonGroupTextProps,
} from "./button-group.types";

/** Joins the controls that are its direct children into one bar. */
export const ButtonGroup = createPart<ButtonGroupProps, HTMLDivElement>(
  "ButtonGroup",
  "div",
  "sora-button-group",
  { orientation: "horizontal" },
  { role: "group" },
);
export const ButtonGroupText = createPart<ButtonGroupTextProps, HTMLDivElement>(
  "ButtonGroupText",
  "div",
  "sora-button-group__text",
);
/** For buttons without a border, such as the primary ones. */
export const ButtonGroupSeparator = createPart<
  ButtonGroupSeparatorProps,
  HTMLDivElement
>(
  "ButtonGroupSeparator",
  "div",
  "sora-button-group__separator",
  {},
  { "aria-hidden": true },
);
