import { Bubble, BubbleContent, BubbleGroup } from "@soraui/react";

export default function BubbleVariantExample() {
  return (
    <BubbleGroup style={{ width: "100%", maxWidth: "26rem" }}>
      {(
        [
          "default",
          "secondary",
          "muted",
          "tinted",
          "outline",
          "ghost",
          "destructive",
        ] as const
      ).map((variant) => (
        <Bubble key={variant} variant={variant}>
          <BubbleContent>The {variant} variant.</BubbleContent>
        </Bubble>
      ))}
    </BubbleGroup>
  );
}
