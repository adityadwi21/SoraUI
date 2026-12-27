import { ShieldAlert } from "lucide-react";
import {
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@soraui/react";

export default function ItemBasicExample() {
  return (
    <Item variant="outline" style={{ maxWidth: "28rem" }}>
      <ItemMedia variant="icon">
        <ShieldAlert size={18} />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>New sign-in</ItemTitle>
        <ItemDescription>
          Someone signed in from a device you have not used before.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          Review
        </Button>
      </ItemActions>
    </Item>
  );
}
