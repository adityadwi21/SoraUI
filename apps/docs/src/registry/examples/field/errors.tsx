import { Field, FieldError, FieldLabel, Input } from "@soraui/react";

export default function FieldErrorsExample() {
  return (
    <Field invalid style={{ maxWidth: "22rem" }}>
      <FieldLabel htmlFor="code">Shop code</FieldLabel>
      <Input id="code" aria-invalid="true" defaultValue="k" />
      <FieldError
        errors={[
          { message: "Use at least 3 characters." },
          { message: "Add at least one number." },
        ]}
      />
    </Field>
  );
}
