import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ArrowDown, ArrowUp } from "../../utils/icons";
import { chain } from "../../utils/events";
import { createPart, cx } from "../../utils/part";
import { Button } from "../button/button";
import type {
  MessageScrollerButtonProps,
  MessageScrollerContentProps,
  MessageScrollerItemProps,
  MessageScrollerProps,
  MessageScrollerProviderProps,
  MessageScrollerViewportProps,
} from "./message-scroller.types";

type ElementRef = React.MutableRefObject<HTMLDivElement | null>;

interface MessageScrollerApi {
  isAtStart: boolean;
  isAtEnd: boolean;
  scrollToStart: () => void;
  scrollToEnd: () => void;
  /** Moves to the item with this `messageId`. Returns false if there is none. */
  scrollToMessage: (messageId: string) => boolean;
}

interface MessageScrollerContextValue extends MessageScrollerApi {
  viewportRef: ElementRef;
  contentRef: ElementRef;
  spacerRef: ElementRef;
  handleScroll: () => void;
}

const MessageScrollerContext =
  createContext<MessageScrollerContextValue | null>(null);

function useMessageScrollerContext() {
  const context = useContext(MessageScrollerContext);
  if (!context) {
    throw new Error(
      "MessageScroller parts must be used within a <MessageScrollerProvider>",
    );
  }
  return context;
}

/** Position and controls of the MessageScrollerProvider around the caller. */
export function useMessageScroller(): MessageScrollerApi {
  return useMessageScrollerContext();
}

/** Closer to an edge than this counts as being there. */
const EDGE = 8;

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function MessageScrollerProvider({
  autoScroll = false,
  defaultScrollPosition = "end",
  scrollPreviousItemPeek = 48,
  children,
}: MessageScrollerProviderProps) {
  const viewportRef: ElementRef = useRef(null);
  const contentRef: ElementRef = useRef(null);
  const spacerRef: ElementRef = useRef(null);
  const isFollowing = useRef(false);
  const lastTop = useRef(0);
  const [edges, setEdges] = useState({ isAtStart: true, isAtEnd: true });

  const options = useRef({ autoScroll, scrollPreviousItemPeek });
  useEffect(() => {
    options.current = { autoScroll, scrollPreviousItemPeek };
  });

  const getAnchors = () =>
    contentRef.current?.querySelectorAll<HTMLElement>("[data-scroll-anchor]") ??
    [];

  /** Scroll position that puts the item just below the top of the view. */
  const topOf = (item: HTMLElement) => {
    const viewport = viewportRef.current!;
    const offset =
      item.getBoundingClientRect().top - viewport.getBoundingClientRect().top;
    const peek = item.previousElementSibling
      ? options.current.scrollPreviousItemPeek
      : 0;
    return Math.max(0, viewport.scrollTop + offset - peek);
  };

  /** Space below a short last turn, so that it can still reach the top. */
  const fitSpacer = () => {
    const viewport = viewportRef.current;
    const spacer = spacerRef.current;
    const anchors = getAnchors();
    const anchor = anchors[anchors.length - 1];
    if (!viewport || !spacer || !anchor) return;
    const contentHeight = viewport.scrollHeight - spacer.offsetHeight;
    const missing = topOf(anchor) + viewport.clientHeight - contentHeight;
    spacer.style.height = `${Math.max(0, Math.floor(missing))}px`;
  };

  const updateEdges = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const { scrollTop, scrollHeight, clientHeight } = viewport;
    const isAtStart = scrollTop <= EDGE;
    const isAtEnd = scrollTop >= scrollHeight - clientHeight - EDGE;
    setEdges((previous) =>
      previous.isAtStart === isAtStart && previous.isAtEnd === isAtEnd
        ? previous
        : { isAtStart, isAtEnd },
    );
    return isAtEnd;
  };

  const handleScroll = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const isAtEnd = updateEdges();
    // A smooth scroll to the end only moves down, so moving up is the reader
    if (isAtEnd) isFollowing.current = true;
    else if (viewport.scrollTop < lastTop.current) isFollowing.current = false;
    lastTop.current = viewport.scrollTop;
  };

  const scrollTo = (top: number, isInstant = false) => {
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    viewportRef.current?.scrollTo?.({
      top,
      behavior: isInstant || reduced ? "auto" : "smooth",
    });
  };

  useIsomorphicLayoutEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    fitSpacer();
    const anchors = getAnchors();
    const lastAnchor = anchors[anchors.length - 1];
    if (defaultScrollPosition === "last-anchor" && lastAnchor)
      viewport.scrollTop = topOf(lastAnchor);
    else if (defaultScrollPosition !== "start")
      viewport.scrollTop = viewport.scrollHeight;
    lastTop.current = viewport.scrollTop;
    isFollowing.current = updateEdges() ?? false;

    let known = lastAnchor;
    let first = content.firstElementChild as HTMLElement | null;
    let firstTop = first?.offsetTop ?? 0;

    const update = () => {
      // Older messages were added above: stay on the message being read
      if (first && content.contains(first) && first.offsetTop > firstTop)
        viewport.scrollTop += first.offsetTop - firstTop;
      first = content.firstElementChild as HTMLElement | null;
      firstTop = first?.offsetTop ?? 0;

      const current = getAnchors();
      const newest = current[current.length - 1];
      fitSpacer();
      if (newest && newest !== known) {
        isFollowing.current = true;
        scrollTo(topOf(newest));
      } else if (options.current.autoScroll && isFollowing.current) {
        const end = viewport.scrollHeight - viewport.clientHeight;
        if (end > viewport.scrollTop + 1) scrollTo(end, true);
      }
      known = newest;
      updateEdges();
    };

    const mutations = new MutationObserver(update);
    mutations.observe(content, { childList: true });
    if (typeof ResizeObserver === "undefined")
      return () => mutations.disconnect();
    const sizes = new ResizeObserver(update);
    sizes.observe(content);
    sizes.observe(viewport);
    return () => {
      mutations.disconnect();
      sizes.disconnect();
    };
  }, []);

  return (
    <MessageScrollerContext.Provider
      value={{
        ...edges,
        scrollToStart: () => scrollTo(0),
        scrollToEnd: () => {
          isFollowing.current = true;
          scrollTo(viewportRef.current?.scrollHeight ?? 0);
        },
        scrollToMessage: (messageId) => {
          const item = [...(contentRef.current?.children ?? [])].find(
            (el) => (el as HTMLElement).dataset.messageId === messageId,
          );
          if (!item) return false;
          isFollowing.current = false;
          scrollTo(topOf(item as HTMLElement));
          return true;
        },
        viewportRef,
        contentRef,
        spacerRef,
        handleScroll,
      }}
    >
      {children}
    </MessageScrollerContext.Provider>
  );
}

export const MessageScroller = createPart<MessageScrollerProps, HTMLDivElement>(
  "MessageScroller",
  "div",
  "sora-message-scroller",
);

export const MessageScrollerViewport = forwardRef<
  HTMLDivElement,
  MessageScrollerViewportProps
>(({ className, onScroll, ...props }, ref) => {
  const { viewportRef, handleScroll } = useMessageScrollerContext();
  return (
    <div
      ref={(el) => {
        viewportRef.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      }}
      role="region"
      aria-label="Conversation"
      tabIndex={0}
      onScroll={chain(onScroll, handleScroll)}
      className={cx("sora-message-scroller__viewport", className)}
      {...props}
    />
  );
});
MessageScrollerViewport.displayName = "MessageScrollerViewport";

export const MessageScrollerContent = forwardRef<
  HTMLDivElement,
  MessageScrollerContentProps
>(({ className, ...props }, ref) => {
  const { contentRef, spacerRef } = useMessageScrollerContext();
  return (
    <>
      <div
        ref={(el) => {
          contentRef.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        }}
        role="log"
        aria-relevant="additions"
        className={cx("sora-message-scroller__content", className)}
        {...props}
      />
      <div ref={spacerRef} aria-hidden="true" />
    </>
  );
});
MessageScrollerContent.displayName = "MessageScrollerContent";

export const MessageScrollerItem = forwardRef<
  HTMLDivElement,
  MessageScrollerItemProps
>(({ messageId, scrollAnchor = false, className, ...props }, ref) => (
  <div
    ref={ref}
    data-message-id={messageId}
    data-scroll-anchor={scrollAnchor ? "" : undefined}
    className={cx("sora-message-scroller__item", className)}
    {...props}
  />
));
MessageScrollerItem.displayName = "MessageScrollerItem";

export const MessageScrollerButton = forwardRef<
  HTMLButtonElement,
  MessageScrollerButtonProps
>(({ direction = "end", className, onClick, children, ...props }, ref) => {
  const { isAtStart, isAtEnd, scrollToStart, scrollToEnd } =
    useMessageScrollerContext();
  const toEnd = direction === "end";
  if (toEnd ? isAtEnd : isAtStart) return null;
  return (
    <Button
      ref={ref}
      variant="outline"
      size="icon"
      rounded
      aria-label={
        toEnd ? "Go to the latest message" : "Go to the first message"
      }
      onClick={chain(onClick, toEnd ? scrollToEnd : scrollToStart)}
      className={cx(
        "sora-message-scroller__button",
        `sora-message-scroller__button--${direction}`,
        className,
      )}
      {...props}
    >
      {children ??
        (toEnd ? (
          <ArrowDown size={16} aria-hidden="true" />
        ) : (
          <ArrowUp size={16} aria-hidden="true" />
        ))}
    </Button>
  );
});
MessageScrollerButton.displayName = "MessageScrollerButton";
