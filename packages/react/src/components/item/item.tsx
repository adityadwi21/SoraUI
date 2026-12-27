import { createPart } from "../../utils/part";
import type {
  ItemActionsProps,
  ItemContentProps,
  ItemDescriptionProps,
  ItemFooterProps,
  ItemGroupProps,
  ItemHeaderProps,
  ItemMediaProps,
  ItemProps,
  ItemSeparatorProps,
  ItemTitleProps,
} from "./item.types";

export const Item = createPart<ItemProps, HTMLDivElement>(
  "Item",
  "div",
  "sora-item",
  { variant: "default", size: "default" },
);
export const ItemGroup = createPart<ItemGroupProps, HTMLDivElement>(
  "ItemGroup",
  "div",
  "sora-item-group",
);
export const ItemSeparator = createPart<ItemSeparatorProps, HTMLHRElement>(
  "ItemSeparator",
  "hr",
  "sora-item-separator",
);
export const ItemMedia = createPart<ItemMediaProps, HTMLDivElement>(
  "ItemMedia",
  "div",
  "sora-item__media",
  { variant: "default" },
);
export const ItemContent = createPart<ItemContentProps, HTMLDivElement>(
  "ItemContent",
  "div",
  "sora-item__content",
);
export const ItemTitle = createPart<ItemTitleProps, HTMLDivElement>(
  "ItemTitle",
  "div",
  "sora-item__title",
);
export const ItemDescription = createPart<
  ItemDescriptionProps,
  HTMLParagraphElement
>("ItemDescription", "p", "sora-item__description");
export const ItemActions = createPart<ItemActionsProps, HTMLDivElement>(
  "ItemActions",
  "div",
  "sora-item__actions",
);
export const ItemHeader = createPart<ItemHeaderProps, HTMLDivElement>(
  "ItemHeader",
  "div",
  "sora-item__header",
);
export const ItemFooter = createPart<ItemFooterProps, HTMLDivElement>(
  "ItemFooter",
  "div",
  "sora-item__footer",
);
