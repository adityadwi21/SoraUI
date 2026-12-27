import {
  Avatar,
  AvatarFallback,
  Bubble,
  BubbleContent,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@soraui/react";

export default function MessageBasicExample() {
  return (
    <MessageGroup style={{ width: "100%", maxWidth: "30rem" }}>
      <Message>
        <MessageAvatar>
          <Avatar size="sm">
            <AvatarFallback>BS</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Budi</MessageHeader>
          <Bubble variant="muted">
            <BubbleContent>Can you check the new menu?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Sure, I will read it now.</BubbleContent>
          </Bubble>
          <MessageFooter>Read 16.24</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
