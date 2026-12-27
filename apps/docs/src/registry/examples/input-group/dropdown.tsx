import { ChevronDown } from "lucide-react";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@soraui/react";

export default function InputGroupDropdownExample() {
  return (
    <InputGroup style={{ maxWidth: "22rem" }}>
      <InputGroupInput aria-label="File name" placeholder="File name" />
      <InputGroupAddon align="inline-end">
        <Dropdown>
          <DropdownTrigger asChild>
            <InputGroupButton aria-label="File type">
              .pdf <ChevronDown size={14} />
            </InputGroupButton>
          </DropdownTrigger>
          <DropdownContent align="end">
            <DropdownItem>.pdf</DropdownItem>
            <DropdownItem>.csv</DropdownItem>
          </DropdownContent>
        </Dropdown>
      </InputGroupAddon>
    </InputGroup>
  );
}
