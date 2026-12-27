import { Checkbox, DirectionProvider, Field, FieldLabel } from "@soraui/react";

export default function CheckboxRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Field orientation="horizontal">
        <Checkbox id="rtl-terms" />
        <FieldLabel htmlFor="rtl-terms">أوافق على الشروط</FieldLabel>
      </Field>
    </DirectionProvider>
  );
}
