import { ButtonGroup, ButtonGroupText, Input } from "@soraui/react";

export default function ButtonGroupTextExample() {
  return (
    <ButtonGroup style={{ maxWidth: "22rem" }}>
      <ButtonGroupText asChild>
        <label htmlFor="group-url">https://</label>
      </ButtonGroupText>
      <Input id="group-url" placeholder="kopi.example" />
    </ButtonGroup>
  );
}
