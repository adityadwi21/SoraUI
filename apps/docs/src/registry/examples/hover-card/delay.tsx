import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@soraui/react";

export default function HoverCardDelayExample() {
  return (
    <HoverCard openDelay={0} closeDelay={100}>
      <HoverCardTrigger>
        <Button variant="outline">Opens at once</Button>
      </HoverCardTrigger>
      <HoverCardContent style={{ padding: "1rem" }}>
        No waiting.
      </HoverCardContent>
    </HoverCard>
  );
}
