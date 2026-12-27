import { ChevronDown } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
  Item,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@soraui/react";

export default function ItemDropdownExample() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">
          Choose a person <ChevronDown size={16} />
        </Button>
      </DropdownTrigger>
      <DropdownContent style={{ minWidth: "16rem" }}>
        {["Rina Wulandari", "Budi Santoso", "Sari Lestari"].map((name) => (
          <DropdownItem key={name}>
            <Item size="xs" style={{ padding: 0 }}>
              <ItemMedia>
                <Avatar size="sm">
                  <AvatarFallback>{name[0]}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{name}</ItemTitle>
              </ItemContent>
            </Item>
          </DropdownItem>
        ))}
      </DropdownContent>
    </Dropdown>
  );
}
