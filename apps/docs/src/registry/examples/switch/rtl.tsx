import { DirectionProvider, Field, FieldLabel, Switch } from "@soraui/react";

export default function SwitchRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Field orientation="horizontal">
        <Switch id="rtl-switch" defaultChecked />
        <FieldLabel htmlFor="rtl-switch">وضع الطيران</FieldLabel>
      </Field>
    </DirectionProvider>
  );
}
