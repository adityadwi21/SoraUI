import { ChevronRight } from "lucide-react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@soraui/react";

export default function ItemLinkExample() {
  return (
    <Item asChild variant="outline" style={{ maxWidth: "28rem" }}>
      <a href="#docs">
        <ItemContent>
          <ItemTitle>Read the documentation</ItemTitle>
          <ItemDescription>
            Guides and examples for every component.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <ChevronRight size={16} />
        </ItemActions>
      </a>
    </Item>
  );
}
