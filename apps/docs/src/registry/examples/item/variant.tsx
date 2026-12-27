import { Item, ItemContent, ItemDescription, ItemTitle } from "@soraui/react";

export default function ItemVariantExample() {
  return (
    <div
      style={{ display: "grid", gap: "1rem", width: "100%", maxWidth: "28rem" }}
    >
      <Item>
        <ItemContent>
          <ItemTitle>Default</ItemTitle>
          <ItemDescription>No border or background.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Outline</ItemTitle>
          <ItemDescription>With a border.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>Muted</ItemTitle>
          <ItemDescription>With a background.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  );
}
