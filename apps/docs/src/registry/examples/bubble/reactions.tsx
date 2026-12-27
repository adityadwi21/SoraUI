import { Bubble, BubbleContent, BubbleReactions } from "@soraui/react";

export default function BubbleReactionsExample() {
  return (
    <Bubble variant="muted" style={{ marginBottom: "1rem" }}>
      <BubbleContent>The order arrived, thank you!</BubbleContent>
      <BubbleReactions align="end">
        <span role="img" aria-label="Thumbs up">
          👍
        </span>
        <span role="img" aria-label="Party">
          🎉
        </span>
      </BubbleReactions>
    </Bubble>
  );
}
