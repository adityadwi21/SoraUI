import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  ItemTitle,
  Spinner,
} from "@soraui/react";

export default function SpinnerBasicExample() {
  return (
    <Item variant="muted" style={{ maxWidth: "20rem" }}>
      <ItemMedia>
        <Spinner />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Processing payment...</ItemTitle>
      </ItemContent>
      <ItemActions>Rp 150.000</ItemActions>
    </Item>
  );
}
