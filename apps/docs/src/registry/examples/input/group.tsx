import { Info } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@soraui/react";

export default function InputGroupExample() {
  return (
    <InputGroup style={{ maxWidth: "20rem" }}>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Website" placeholder="kopi.example" />
      <InputGroupAddon align="inline-end">
        <Info size={16} />
      </InputGroupAddon>
    </InputGroup>
  );
}
