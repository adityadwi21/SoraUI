import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  DirectionProvider,
} from "@soraui/react";

export default function AvatarRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <AvatarGroup dir="rtl">
        <Avatar>
          <AvatarFallback>أح</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>لم</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>سع</AvatarFallback>
        </Avatar>
      </AvatarGroup>
    </DirectionProvider>
  );
}
