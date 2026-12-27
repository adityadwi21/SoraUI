import {
  Avatar,
  AvatarFallback,
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@soraui/react";

export default function EmptyAvatarExample() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <Avatar size="lg">
            <AvatarFallback>RW</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>Rina is offline</EmptyTitle>
        <EmptyDescription>
          Leave a message, and Rina gets it when they are back.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Leave a message</Button>
      </EmptyContent>
    </Empty>
  );
}
