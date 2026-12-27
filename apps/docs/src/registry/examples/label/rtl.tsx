import { Checkbox, DirectionProvider, Field, Label } from "@soraui/react";

export default function LabelRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Field orientation="horizontal">
        <Checkbox id="label-rtl" />
        <Label htmlFor="label-rtl">أوافق على الشروط</Label>
      </Field>
    </DirectionProvider>
  );
}
