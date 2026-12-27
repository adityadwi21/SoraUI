import { useState } from "react";
import {
  Bubble,
  BubbleContent,
  Button,
  Message,
  MessageContent,
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@soraui/react";

export default function MessageScrollerBasicExample() {
  const [messages, setMessages] = useState([
    { id: "1", mine: true, text: "How do I make pour-over coffee?" },
    {
      id: "2",
      mine: false,
      text: "Use 15 grams of coffee and 250 ml of water. Rinse the filter first. Pour slowly, in circles, for about three minutes.",
    },
  ]);
  const send = () =>
    setMessages((current) => {
      const id = current.length + 1;
      return [
        ...current,
        { id: `${id}`, mine: true, text: `Question ${Math.ceil(id / 2)}` },
        {
          id: `${id + 1}`,
          mine: false,
          text: "This is where the answer goes. It can be as long as it needs to be.",
        },
      ];
    });

  return (
    <div style={{ width: "100%", maxWidth: "28rem" }}>
      <MessageScrollerProvider autoScroll>
        <MessageScroller style={{ height: "18rem" }}>
          <MessageScrollerViewport aria-label="Conversation">
            <MessageScrollerContent>
              {messages.map(({ id, mine, text }) => (
                <MessageScrollerItem
                  key={id}
                  messageId={id}
                  scrollAnchor={mine}
                >
                  <Message align={mine ? "end" : "start"}>
                    <MessageContent>
                      <Bubble
                        variant={mine ? "default" : "ghost"}
                        align={mine ? "end" : "start"}
                      >
                        <BubbleContent>{text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <Button style={{ marginTop: "0.75rem" }} onClick={send}>
        Send a message
      </Button>
    </div>
  );
}
