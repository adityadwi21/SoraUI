import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Spinner,
} from "@soraui/react";

export default function SpinnerInputGroupExample() {
  return (
    <InputGroup style={{ maxWidth: "20rem" }}>
      <InputGroupInput aria-label="Search" placeholder="Search..." />
      <InputGroupAddon align="inline-end">
        <Spinner />
      </InputGroupAddon>
    </InputGroup>
  );
}
