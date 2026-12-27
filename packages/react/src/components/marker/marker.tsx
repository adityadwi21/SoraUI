import { createPart } from "../../utils/part";
import type {
  MarkerContentProps,
  MarkerIconProps,
  MarkerProps,
} from "./marker.types";

export const Marker = createPart<MarkerProps, HTMLDivElement>(
  "Marker",
  "div",
  "sora-marker",
  { variant: "default" },
);
export const MarkerIcon = createPart<MarkerIconProps, HTMLSpanElement>(
  "MarkerIcon",
  "span",
  "sora-marker__icon",
  {},
  { "aria-hidden": true },
);
export const MarkerContent = createPart<MarkerContentProps, HTMLSpanElement>(
  "MarkerContent",
  "span",
  "sora-marker__content",
  { shimmer: false },
);
