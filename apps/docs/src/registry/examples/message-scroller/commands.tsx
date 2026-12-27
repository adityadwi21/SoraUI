import {
  Bubble,
  BubbleContent,
  Button,
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
  useMessageScroller,
} from "@soraui/react";

function Toolbar() {
  const { scrollToMessage, scrollToEnd, isAtEnd } = useMessageScroller();
  return (
    <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem" }}>
      <Button
        size="sm"
        variant="outline"
        onClick={() => scrollToMessage("order-5")}
      >
        Go to order 5
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={isAtEnd}
        onClick={scrollToEnd}
      >
        Latest
      </Button>
    </div>
  );
}

export default function MessageScrollerCommandsExample() {
  return (
    <MessageScrollerProvider defaultScrollPosition="end">
      <div style={{ width: "100%", maxWidth: "26rem" }}>
        <Toolbar />
        <MessageScroller style={{ height: "14rem" }}>
          <MessageScrollerViewport aria-label="Orders">
            <MessageScrollerContent>
              {Array.from({ length: 20 }, (_, i) => (
                <MessageScrollerItem key={i} messageId={`order-${i + 1}`}>
                  <Bubble variant="muted">
                    <BubbleContent>Order {i + 1} is ready.</BubbleContent>
                  </Bubble>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
        </MessageScroller>
      </div>
    </MessageScrollerProvider>
  );
}
