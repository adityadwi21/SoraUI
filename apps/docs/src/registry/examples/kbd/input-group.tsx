import { Search } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Kbd,
  KbdGroup,
} from "@soraui/react";

export default function KbdInputGroupExample() {
  return (
    <InputGroup style={{ maxWidth: "20rem" }}>
      <InputGroupAddon>
        <Search size={16} />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search..." />
      <InputGroupAddon align="inline-end">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
    </InputGroup>
  );
}
