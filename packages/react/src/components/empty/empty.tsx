import { createPart } from "../../utils/part";
import type {
  EmptyContentProps,
  EmptyDescriptionProps,
  EmptyHeaderProps,
  EmptyMediaProps,
  EmptyProps,
  EmptyTitleProps,
} from "./empty.types";

export const Empty = createPart<EmptyProps, HTMLDivElement>(
  "Empty",
  "div",
  "sora-empty",
  { variant: "default" },
);
export const EmptyHeader = createPart<EmptyHeaderProps, HTMLDivElement>(
  "EmptyHeader",
  "div",
  "sora-empty__header",
);
export const EmptyMedia = createPart<EmptyMediaProps, HTMLDivElement>(
  "EmptyMedia",
  "div",
  "sora-empty__media",
  { variant: "default" },
);
export const EmptyTitle = createPart<EmptyTitleProps, HTMLDivElement>(
  "EmptyTitle",
  "div",
  "sora-empty__title",
);
export const EmptyDescription = createPart<
  EmptyDescriptionProps,
  HTMLParagraphElement
>("EmptyDescription", "p", "sora-empty__description");
export const EmptyContent = createPart<EmptyContentProps, HTMLDivElement>(
  "EmptyContent",
  "div",
  "sora-empty__content",
);
