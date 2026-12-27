import { ChevronDown } from "lucide-react";
import {
  Button,
  ButtonGroup,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
} from "@soraui/react";

export default function ButtonGroupDropdownExample() {
  return (
    <ButtonGroup>
      <Button variant="outline">Follow</Button>
      <Dropdown>
        <DropdownTrigger asChild>
          <Button variant="outline" size="icon" aria-label="More options">
            <ChevronDown size={16} />
          </Button>
        </DropdownTrigger>
        <DropdownContent align="end">
          <DropdownItem>Mute</DropdownItem>
          <DropdownItem>Share</DropdownItem>
          <DropdownItem destructive>Block</DropdownItem>
        </DropdownContent>
      </Dropdown>
    </ButtonGroup>
  );
}
