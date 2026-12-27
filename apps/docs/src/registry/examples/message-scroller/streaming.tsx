import { useEffect, useState } from "react";
import {
  Button,
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@soraui/react";

const answer = Array.from(
  { length: 24 },
  (_, i) => `Line ${i + 1} of the answer.`,
);

export default function MessageScrollerStreamingExample() {
  const [count, setCount] = useState(3);
  const running = count < answer.length;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setCount((c) => c + 1), 250);
    return () => clearTimeout(timer);
  }, [count, running]);

  return (
    <div style={{ width: "100%", maxWidth: "28rem" }}>
      <MessageScrollerProvider autoScroll>
        <MessageScroller style={{ height: "14rem" }}>
          <MessageScrollerViewport aria-label="Answer">
            <MessageScrollerContent>
              <MessageScrollerItem>
                {answer.slice(0, count).map((line) => (
                  <p key={line} style={{ margin: "0 0 0.5rem" }}>
                    {line}
                  </p>
                ))}
              </MessageScrollerItem>
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <Button
        variant="outline"
        size="sm"
        style={{ marginTop: "0.75rem" }}
        disabled={running}
        onClick={() => setCount(3)}
      >
        Play again
      </Button>
    </div>
  );
}
