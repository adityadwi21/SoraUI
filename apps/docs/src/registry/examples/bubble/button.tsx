import { Bubble, BubbleContent, BubbleGroup } from "@soraui/react";

export default function BubbleButtonExample() {
  return (
    <BubbleGroup style={{ width: "100%", maxWidth: "26rem" }}>
      <Bubble variant="outline">
        <BubbleContent asChild>
          <button type="button">Where is my order?</button>
        </BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent asChild>
          <a href="#hours">See our opening hours</a>
        </BubbleContent>
      </Bubble>
    </BubbleGroup>
  );
}
