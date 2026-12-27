import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@soraui/react";

export default function InputGroupTextExample() {
  return (
    <div
      style={{ display: "grid", gap: "1rem", width: "100%", maxWidth: "22rem" }}
    >
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>Rp</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Amount"
          inputMode="numeric"
          placeholder="0"
        />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Shop name" placeholder="my-shop" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.kopi.example</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
