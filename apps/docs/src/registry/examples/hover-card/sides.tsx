import { HoverCard, HoverCardContent, HoverCardTrigger } from "@soraui/react";

export default function HoverCardSidesExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
      {(["left", "top", "bottom", "right"] as const).map((side) => (
        <HoverCard key={side} openDelay={100}>
          <HoverCardTrigger>{side}</HoverCardTrigger>
          <HoverCardContent placement={side} style={{ padding: "0.75rem" }}>
            Opens on the {side}.
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  );
}
