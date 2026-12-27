import { Search } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@soraui/react";

export default function InputGroupBasicExample() {
  return (
    <InputGroup style={{ maxWidth: "20rem" }}>
      <InputGroupInput aria-label="Search" placeholder="Search..." />
      <InputGroupAddon>
        <Search size={16} />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
    </InputGroup>
  );
}
