import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  Switch,
} from "@soraui/react";

export default function FieldSwitchExample() {
  return (
    <Field orientation="horizontal" style={{ maxWidth: "24rem" }}>
      <FieldContent>
        <FieldLabel htmlFor="two-factor">Two-step sign-in</FieldLabel>
        <FieldDescription>Asks for a code from your phone.</FieldDescription>
      </FieldContent>
      <Switch id="two-factor" />
    </Field>
  );
}
