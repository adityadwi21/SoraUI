import { Avatar, AvatarFallback } from "@soraui/react";

export default function AvatarShapeExample() {
  return (
    <div style={{ display: "flex", gap: "0.75rem" }}>
      <Avatar>
        <AvatarFallback>C</AvatarFallback>
      </Avatar>
      <Avatar shape="rounded">
        <AvatarFallback>R</AvatarFallback>
      </Avatar>
      <Avatar shape="square">
        <AvatarFallback>S</AvatarFallback>
      </Avatar>
    </div>
  );
}
