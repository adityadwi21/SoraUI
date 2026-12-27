import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
} from "@soraui/react";

export default function FieldInputExample() {
  return (
    <FieldGroup style={{ maxWidth: "22rem" }}>
      <Field>
        <FieldLabel htmlFor="username">Username</FieldLabel>
        <Input id="username" placeholder="rina" />
        <FieldDescription>Other people can see this name.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel htmlFor="new-password">Password</FieldLabel>
        <Input
          id="new-password"
          type="password"
          aria-invalid="true"
          aria-describedby="new-password-error"
          defaultValue="kopi"
        />
        <FieldError id="new-password-error">
          Use at least 8 characters.
        </FieldError>
      </Field>
    </FieldGroup>
  );
}
