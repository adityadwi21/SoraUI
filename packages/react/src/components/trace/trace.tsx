import { forwardRef } from "react";
import { ChevronRight } from "../../utils/icons";
import { createPart, cx } from "../../utils/part";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../collapsible/collapsible";
import type {
  TraceCollapsibleContentProps,
  TraceCollapsibleProps,
  TraceCollapsibleTriggerProps,
  TraceDescriptionProps,
  TraceIconProps,
  TraceLineProps,
  TraceProps,
  TraceTitleProps,
} from "./trace.types";

export const Trace = createPart<TraceProps, HTMLDivElement>(
  "Trace",
  "div",
  "sora-trace",
);
/** One step. Wrap it in a link or a trigger to make it do something. */
export const TraceLine = createPart<TraceLineProps, HTMLSpanElement>(
  "TraceLine",
  "span",
  "sora-trace__line",
  { status: undefined },
);
export const TraceIcon = createPart<TraceIconProps, HTMLSpanElement>(
  "TraceIcon",
  "span",
  "sora-trace__icon",
  {},
  { "aria-hidden": true },
);
export const TraceTitle = createPart<TraceTitleProps, HTMLSpanElement>(
  "TraceTitle",
  "span",
  "sora-trace__title",
);
export const TraceDescription = createPart<
  TraceDescriptionProps,
  HTMLSpanElement
>("TraceDescription", "span", "sora-trace__description");

export const TraceCollapsible = forwardRef<
  HTMLDivElement,
  TraceCollapsibleProps
>((props, ref) => <Collapsible ref={ref} {...props} />);
TraceCollapsible.displayName = "TraceCollapsible";

export const TraceCollapsibleTrigger = forwardRef<
  HTMLButtonElement,
  TraceCollapsibleTriggerProps
>(({ className, children, ...props }, ref) => (
  <CollapsibleTrigger
    ref={ref}
    className={cx("sora-trace__trigger", className)}
    {...props}
  >
    {children}
    <ChevronRight
      size={14}
      className="sora-trace__chevron"
      aria-hidden="true"
    />
  </CollapsibleTrigger>
));
TraceCollapsibleTrigger.displayName = "TraceCollapsibleTrigger";

export const TraceCollapsibleContent = forwardRef<
  HTMLDivElement,
  TraceCollapsibleContentProps
>(({ className, ...props }, ref) => (
  <CollapsibleContent
    ref={ref}
    className={cx("sora-trace__content", className)}
    {...props}
  />
));
TraceCollapsibleContent.displayName = "TraceCollapsibleContent";
