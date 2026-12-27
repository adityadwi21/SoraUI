import { Inbox } from "lucide-react";
import { Item, ItemContent, ItemMedia, ItemTitle } from "@soraui/react";

export default function ItemSizeExample() {
  return (
    <div
      style={{ display: "grid", gap: "1rem", width: "100%", maxWidth: "28rem" }}
    >
      <Item variant="outline">
        <ItemMedia variant="icon">
          <Inbox size={18} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Default</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="sm">
        <ItemMedia variant="icon">
          <Inbox size={18} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Small</ItemTitle>
        </ItemContent>
      </Item>
      <Item variant="outline" size="xs">
        <ItemMedia variant="icon">
          <Inbox size={16} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Extra small</ItemTitle>
        </ItemContent>
      </Item>
    </div>
  );
}
