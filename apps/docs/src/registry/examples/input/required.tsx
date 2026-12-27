import { Field, Input, Label } from "@soraui/react";

export default function InputRequiredExample() {
  return (
    <Field style={{ maxWidth: "20rem" }}>
      <Label htmlFor="required-name" required>
        Name
      </Label>
      <Input id="required-name" required />
    </Field>
  );
}
