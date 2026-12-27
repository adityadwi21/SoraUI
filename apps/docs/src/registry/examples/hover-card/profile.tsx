import {
  Avatar,
  AvatarFallback,
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Typography,
} from "@soraui/react";

export default function HoverCardProfileExample() {
  return (
    <HoverCard>
      <HoverCardTrigger>
        <Button variant="link">@rina</Button>
      </HoverCardTrigger>
      <HoverCardContent style={{ padding: "1rem", width: "280px" }}>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Avatar>
            <AvatarFallback>RW</AvatarFallback>
          </Avatar>
          <div>
            <div style={{ fontWeight: 500, fontSize: "0.875rem" }}>
              Rina Wulandari
            </div>
            <Typography variant="muted">
              Roasts coffee in Bandung. Joined in May 2024.
            </Typography>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
