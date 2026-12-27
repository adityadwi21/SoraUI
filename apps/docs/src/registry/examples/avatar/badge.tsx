import { Avatar, AvatarBadge, AvatarFallback } from "@soraui/react";

export default function AvatarBadgeExample() {
  return (
    <div style={{ display: "flex", gap: "1rem" }}>
      <Avatar>
        <AvatarFallback>RW</AvatarFallback>
        <AvatarBadge status="online" />
      </Avatar>
      <Avatar>
        <AvatarFallback>BP</AvatarFallback>
        <AvatarBadge status="busy" />
      </Avatar>
      <Avatar>
        <AvatarFallback>MA</AvatarFallback>
        <AvatarBadge status="offline" />
      </Avatar>
    </div>
  );
}
