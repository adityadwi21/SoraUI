import { Field, FieldError, FieldLabel, Switch } from "@soraui/react";

export default function SwitchInvalidExample() {
  return (
    <Field invalid style={{ maxWidth: "24rem" }}>
      <Field orientation="horizontal">
        <Switch id="invalid-switch" aria-invalid="true" />
        <FieldLabel htmlFor="invalid-switch">Accept the house rules</FieldLabel>
      </Field>
      <FieldError>Turn this on to continue.</FieldError>
    </Field>
  );
}
