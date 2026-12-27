import {
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemHeader,
  ItemTitle,
} from "@soraui/react";

export default function ItemHeaderExample() {
  return (
    <Item variant="outline" style={{ maxWidth: "16rem" }}>
      <ItemHeader>
        <div
          style={{
            width: "100%",
            aspectRatio: "16 / 9",
            borderRadius: "var(--ui-radius)",
            background:
              "linear-gradient(135deg, var(--ui-primary), var(--ui-accent))",
          }}
        />
      </ItemHeader>
      <ItemContent>
        <ItemTitle>Morning blend</ItemTitle>
        <ItemDescription>Light roast, 250 g</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm">Add</Button>
      </ItemActions>
    </Item>
  );
}
