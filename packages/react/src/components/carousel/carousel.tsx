import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "../../utils/icons";
import { useDirection } from "@soraui/hooks";
import { chain } from "../../utils/events";
import { createPart, cx } from "../../utils/part";
import { Button } from "../button/button";
import type {
  CarouselContentProps,
  CarouselItemProps,
  CarouselNextProps,
  CarouselPreviousProps,
  CarouselProps,
} from "./carousel.types";

interface CarouselApi {
  /** Index of the first slide in view. */
  index: number;
  /** Number of slides. */
  count: number;
  canScrollPrevious: boolean;
  canScrollNext: boolean;
  scrollTo: (index: number) => void;
  scrollPrevious: () => void;
  scrollNext: () => void;
}

interface CarouselContextValue extends CarouselApi {
  contentRef: React.MutableRefObject<HTMLDivElement | null>;
  measure: () => void;
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

/** State and controls of the Carousel around the component that calls it. */
export function useCarousel(): CarouselApi {
  const context = useContext(CarouselContext);
  if (!context) throw new Error("useCarousel must be used within a Carousel");
  return context;
}

const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/** Distance of a slide from the start of the visible area. */
function offsetOf(content: Element, slide: Element, isHorizontal: boolean) {
  const box = content.getBoundingClientRect();
  const rect = slide.getBoundingClientRect();
  if (!isHorizontal) return rect.top - box.top;
  return getComputedStyle(content).direction === "rtl"
    ? box.right - rect.right
    : rect.left - box.left;
}

export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      orientation = "horizontal",
      loop = false,
      autoPlay,
      onIndexChange,
      className,
      onKeyDown,
      onPointerEnter,
      onPointerLeave,
      onFocus,
      onBlur,
      children,
      ...props
    },
    ref,
  ) => {
    const isHorizontal = orientation === "horizontal";
    const contentRef = useRef<HTMLDivElement | null>(null);
    const { isRtl, resolveArrowKey } = useDirection();
    const [state, setState] = useState({
      index: 0,
      count: 0,
      atStart: true,
      atEnd: false,
    });
    const [isPaused, setIsPaused] = useState(false);

    const measure = useCallback(() => {
      const content = contentRef.current;
      if (!content) return;
      const slides = [...content.children];
      const distances = slides.map((slide) =>
        Math.abs(offsetOf(content, slide, isHorizontal)),
      );
      const index = Math.max(0, distances.indexOf(Math.min(...distances)));
      const position = Math.abs(
        isHorizontal ? content.scrollLeft : content.scrollTop,
      );
      const end = isHorizontal
        ? content.scrollWidth - content.clientWidth
        : content.scrollHeight - content.clientHeight;
      const next = {
        index,
        count: slides.length,
        atStart: position < 2,
        atEnd: position > end - 2,
      };
      setState((previous) =>
        Object.entries(next).every(
          ([key, value]) => previous[key as keyof typeof next] === value,
        )
          ? previous
          : next,
      );
    }, [isHorizontal]);

    useEffect(() => {
      measure();
      if (typeof ResizeObserver === "undefined" || !contentRef.current) return;
      const observer = new ResizeObserver(measure);
      observer.observe(contentRef.current);
      return () => observer.disconnect();
    }, [measure, children]);

    const { index, count, atStart, atEnd } = state;
    const onIndexChangeRef = useRef(onIndexChange);
    const reportedIndex = useRef(0);
    useEffect(() => {
      onIndexChangeRef.current = onIndexChange;
    });
    useEffect(() => {
      if (index === reportedIndex.current) return;
      reportedIndex.current = index;
      onIndexChangeRef.current?.(index);
    }, [index]);

    const scrollTo = (target: number) => {
      const content = contentRef.current;
      const slide = content?.children[target];
      if (!content || !slide) return;
      const distance = offsetOf(content, slide, isHorizontal);
      content.scrollBy?.({
        [isHorizontal ? "left" : "top"]:
          isHorizontal && isRtl(content) ? -distance : distance,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    };
    const scrollPrevious = () =>
      scrollTo(atStart && loop ? count - 1 : Math.max(0, index - 1));
    const scrollNext = () =>
      scrollTo(atEnd && loop ? 0 : Math.min(count - 1, index + 1));

    const advance = useRef(scrollNext);
    useEffect(() => {
      advance.current = scrollNext;
    });
    useEffect(() => {
      if (!autoPlay || isPaused || prefersReducedMotion()) return;
      const timer = setInterval(() => advance.current(), autoPlay);
      return () => clearInterval(timer);
    }, [autoPlay, isPaused]);

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest("input, textarea, select")) return;
      const direction = isHorizontal
        ? resolveArrowKey(e)
        : { ArrowDown: "next", ArrowUp: "prev" }[e.key];
      if (!direction) return;
      e.preventDefault();
      if (direction === "next") scrollNext();
      else scrollPrevious();
    };

    return (
      <CarouselContext.Provider
        value={{
          index,
          count,
          canScrollPrevious: loop || !atStart,
          canScrollNext: loop || !atEnd,
          scrollTo,
          scrollPrevious,
          scrollNext,
          contentRef,
          measure,
        }}
      >
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          onKeyDown={chain(onKeyDown, handleKeyDown)}
          onPointerEnter={chain(onPointerEnter, () => setIsPaused(true))}
          onPointerLeave={chain(onPointerLeave, () => setIsPaused(false))}
          onFocus={chain(onFocus, () => setIsPaused(true))}
          onBlur={chain(onBlur, () => setIsPaused(false))}
          className={cx(
            "sora-carousel",
            `sora-carousel--${orientation}`,
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = "Carousel";

export const CarouselContent = forwardRef<HTMLDivElement, CarouselContentProps>(
  ({ className, onScroll, ...props }, ref) => {
    const context = useContext(CarouselContext);
    if (!context) throw new Error("CarouselContent must be inside Carousel");
    return (
      <div
        ref={(el) => {
          context.contentRef.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        }}
        tabIndex={0}
        role="group"
        aria-label="Slides"
        onScroll={chain(onScroll, context.measure)}
        className={cx("sora-carousel__content", className)}
        {...props}
      />
    );
  },
);
CarouselContent.displayName = "CarouselContent";

export const CarouselItem = createPart<CarouselItemProps, HTMLDivElement>(
  "CarouselItem",
  "div",
  "sora-carousel__item",
  {},
  { role: "group", "aria-roledescription": "slide" },
);

export const CarouselPrevious = forwardRef<
  HTMLButtonElement,
  CarouselPreviousProps
>(({ className, onClick, children, ...props }, ref) => {
  const { canScrollPrevious, scrollPrevious } = useCarousel();
  return (
    <Button
      ref={ref}
      variant="outline"
      size="icon"
      rounded
      aria-label="Previous slide"
      disabled={!canScrollPrevious}
      onClick={chain(onClick, scrollPrevious)}
      className={cx("sora-carousel__button sora-carousel__previous", className)}
      {...props}
    >
      {children ?? <ChevronLeft size={16} aria-hidden="true" />}
    </Button>
  );
});
CarouselPrevious.displayName = "CarouselPrevious";

export const CarouselNext = forwardRef<HTMLButtonElement, CarouselNextProps>(
  ({ className, onClick, children, ...props }, ref) => {
    const { canScrollNext, scrollNext } = useCarousel();
    return (
      <Button
        ref={ref}
        variant="outline"
        size="icon"
        rounded
        aria-label="Next slide"
        disabled={!canScrollNext}
        onClick={chain(onClick, scrollNext)}
        className={cx("sora-carousel__button sora-carousel__next", className)}
        {...props}
      >
        {children ?? <ChevronRight size={16} aria-hidden="true" />}
      </Button>
    );
  },
);
CarouselNext.displayName = "CarouselNext";
