import { Fragment } from "react";
import { Plus } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@soraui/react";

const people = [
  { name: "Rina Wulandari", email: "rina@kopi.example", initials: "RW" },
  { name: "Budi Santoso", email: "budi@kopi.example", initials: "BS" },
  { name: "Sari Lestari", email: "sari@kopi.example", initials: "SL" },
];

export default function ItemGroupExample() {
  return (
    <ItemGroup style={{ maxWidth: "28rem" }}>
      {people.map((person, index) => (
        <Fragment key={person.email}>
          {index > 0 && <ItemSeparator />}
          <Item>
            <ItemMedia>
              <Avatar>
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{person.name}</ItemTitle>
              <ItemDescription>{person.email}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Invite ${person.name}`}
              >
                <Plus size={16} />
              </Button>
            </ItemActions>
          </Item>
        </Fragment>
      ))}
    </ItemGroup>
  );
}
