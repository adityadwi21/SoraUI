import { Checkbox, Field, FieldError, FieldLabel } from "@soraui/react";

export default function CheckboxInvalidExample() {
  return (
    <Field invalid style={{ maxWidth: "22rem" }}>
      <Field orientation="horizontal">
        <Checkbox
          id="terms-invalid"
          aria-invalid="true"
          aria-describedby="terms-error"
        />
        <FieldLabel htmlFor="terms-invalid">Accept the terms</FieldLabel>
      </Field>
      <FieldError id="terms-error">Accept the terms to continue.</FieldError>
    </Field>
  );
}
