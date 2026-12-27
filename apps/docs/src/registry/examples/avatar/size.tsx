import { Avatar, AvatarFallback } from "@soraui/react";

export default function AvatarSizeExample() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>RW</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}
