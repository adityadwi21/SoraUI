import { createPart } from "../../utils/part";
import type {
  BubbleContentProps,
  BubbleGroupProps,
  BubbleProps,
  BubbleReactionsProps,
} from "./bubble.types";

export const Bubble = createPart<BubbleProps, HTMLDivElement>(
  "Bubble",
  "div",
  "sora-bubble",
  { variant: "default", align: "start" },
);
export const BubbleContent = createPart<BubbleContentProps, HTMLDivElement>(
  "BubbleContent",
  "div",
  "sora-bubble__content",
);
export const BubbleReactions = createPart<BubbleReactionsProps, HTMLDivElement>(
  "BubbleReactions",
  "div",
  "sora-bubble__reactions",
  { side: "bottom", align: "end" },
);
export const BubbleGroup = createPart<BubbleGroupProps, HTMLDivElement>(
  "BubbleGroup",
  "div",
  "sora-bubble-group",
);
