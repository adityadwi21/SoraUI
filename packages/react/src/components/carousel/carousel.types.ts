import type { HTMLAttributes } from "react";
import type { ButtonProps } from "../button/button.types";

export interface CarouselProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /** Continue from the first slide after the last one, and the reverse. */
  loop?: boolean;
  /** Milliseconds between slides. Stops on hover, on focus and with reduced motion. */
  autoPlay?: number;
  /** Called with the index of the slide that comes into view. */
  onIndexChange?: (index: number) => void;
}
export interface CarouselContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface CarouselItemProps extends HTMLAttributes<HTMLDivElement> {}
export interface CarouselPreviousProps extends ButtonProps {}
export interface CarouselNextProps extends ButtonProps {}
