import { FileText } from "lucide-react";
import {
  Bubble,
  BubbleContent,
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  Message,
  MessageContent,
} from "@soraui/react";

export default function MessageAttachmentExample() {
  return (
    <Message align="end" style={{ maxWidth: "30rem" }}>
      <MessageContent>
        <Item variant="outline" size="sm">
          <ItemMedia variant="icon">
            <FileText size={18} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>menu.pdf</ItemTitle>
            <ItemDescription>240 KB</ItemDescription>
          </ItemContent>
        </Item>
        <Bubble>
          <BubbleContent>Here is the final version.</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  );
}
