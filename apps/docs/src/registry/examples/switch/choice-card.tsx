import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
  Switch,
} from "@soraui/react";

export default function SwitchChoiceCardExample() {
  return (
    <FieldLabel htmlFor="share-switch" style={{ maxWidth: "24rem" }}>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldTitle>Share across devices</FieldTitle>
          <FieldDescription>
            Your list shows up on every device you use.
          </FieldDescription>
        </FieldContent>
        <Switch id="share-switch" />
      </Field>
    </FieldLabel>
  );
}
