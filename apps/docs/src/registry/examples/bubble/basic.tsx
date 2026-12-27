import { Bubble, BubbleContent, BubbleGroup } from "@soraui/react";

export default function BubbleBasicExample() {
  return (
    <BubbleGroup style={{ width: "100%", maxWidth: "26rem" }}>
      <Bubble variant="muted">
        <BubbleContent>Is the shop open tomorrow?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Yes, from 8 to 5.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  );
}
