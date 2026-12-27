import { Bubble, BubbleContent, BubbleGroup } from "@soraui/react";

export default function BubbleAlignExample() {
  return (
    <BubbleGroup style={{ width: "100%", maxWidth: "26rem" }}>
      <Bubble variant="secondary">
        <BubbleContent>On the start side.</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>On the end side.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  );
}
