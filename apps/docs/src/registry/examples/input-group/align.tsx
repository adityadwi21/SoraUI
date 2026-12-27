import { CreditCard, Mail } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@soraui/react";

export default function InputGroupAlignExample() {
  return (
    <div
      style={{ display: "grid", gap: "1rem", width: "100%", maxWidth: "22rem" }}
    >
      <InputGroup>
        <InputGroupInput
          aria-label="Email"
          type="email"
          placeholder="you@kopi.example"
        />
        <InputGroupAddon>
          <Mail size={16} />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Card number" placeholder="Card number" />
        <InputGroupAddon align="inline-end">
          <CreditCard size={16} />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-label="Note" placeholder="Write a note..." />
        <InputGroupAddon align="block-start">
          <InputGroupText>note.md</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="block-end">
          <InputGroupText>0/280</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
