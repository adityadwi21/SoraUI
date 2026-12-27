import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  Input,
  Textarea,
} from "@soraui/react";

export default function FieldResponsiveExample() {
  return (
    <FieldGroup>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="full-name">Name</FieldLabel>
          <FieldDescription>As on your ID card.</FieldDescription>
        </FieldContent>
        <Input id="full-name" />
      </Field>
      <FieldSeparator />
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="about">About you</FieldLabel>
          <FieldDescription>Up to 200 characters.</FieldDescription>
        </FieldContent>
        <Textarea id="about" />
      </Field>
    </FieldGroup>
  );
}
