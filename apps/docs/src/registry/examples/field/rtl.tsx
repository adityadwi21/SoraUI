import {
  DirectionProvider,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
  Switch,
} from "@soraui/react";

export default function FieldRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <FieldGroup style={{ maxWidth: "22rem" }}>
        <Field>
          <FieldLabel htmlFor="field-rtl">الاسم</FieldLabel>
          <Input id="field-rtl" />
          <FieldDescription>كما يظهر في الهوية.</FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <Switch id="field-rtl-switch" />
          <FieldLabel htmlFor="field-rtl-switch">أرسل لي الأخبار</FieldLabel>
        </Field>
      </FieldGroup>
    </DirectionProvider>
  );
}
