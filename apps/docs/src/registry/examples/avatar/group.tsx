import { Avatar, AvatarFallback, AvatarGroup } from "@soraui/react";

export default function AvatarGroupExample() {
  return (
    <AvatarGroup max={3}>
      <Avatar>
        <AvatarFallback>RW</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>BP</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MA</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>DS</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>LN</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  );
}
