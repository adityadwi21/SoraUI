import { Copy, RefreshCw, ThumbsUp } from "lucide-react";
import {
  Bubble,
  BubbleContent,
  Button,
  Message,
  MessageContent,
  MessageFooter,
} from "@soraui/react";

export default function MessageActionsExample() {
  return (
    <Message style={{ maxWidth: "30rem" }}>
      <MessageContent>
        <Bubble variant="ghost">
          <BubbleContent>
            Use 15 grams of coffee for 250 ml of water.
          </BubbleContent>
        </Bubble>
        <MessageFooter>
          <Button variant="ghost" size="icon" aria-label="Copy">
            <Copy size={14} />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Good answer">
            <ThumbsUp size={14} />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Try again">
            <RefreshCw size={14} />
          </Button>
        </MessageFooter>
      </MessageContent>
    </Message>
  );
}
