import { createPart } from "../../utils/part";
import type { ScrollAreaProps } from "./scroll-area.types";

/**
 * Scrolls natively, with a thin scrollbar in the theme's colors. It takes the
 * focus, so that the arrow keys work when nothing inside can be focused.
 */
export const ScrollArea = createPart<ScrollAreaProps, HTMLDivElement>(
  "ScrollArea",
  "div",
  "sora-scroll-area",
  { orientation: "vertical" },
  { tabIndex: 0 },
);
