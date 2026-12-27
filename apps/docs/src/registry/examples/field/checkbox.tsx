import {
  Checkbox,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@soraui/react";

export default function FieldCheckboxExample() {
  return (
    <FieldSet style={{ maxWidth: "22rem" }}>
      <FieldLegend variant="label">Show on the desktop</FieldLegend>
      <FieldDescription>Choose what you want to see.</FieldDescription>
      <FieldGroup style={{ gap: "0.75rem" }}>
        <Field orientation="horizontal">
          <Checkbox id="disks" defaultChecked />
          <FieldLabel htmlFor="disks">Hard disks</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="drives" />
          <FieldLabel htmlFor="drives">External drives</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
