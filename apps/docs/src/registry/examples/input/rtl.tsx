import {
  DirectionProvider,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
} from "@soraui/react";

export default function InputRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Field style={{ maxWidth: "20rem" }}>
        <FieldLabel htmlFor="rtl-key">مفتاح الوصول</FieldLabel>
        <Input id="rtl-key" placeholder="اكتب المفتاح هنا" />
        <FieldDescription>تجده في صفحة الإعدادات.</FieldDescription>
      </Field>
    </DirectionProvider>
  );
}
