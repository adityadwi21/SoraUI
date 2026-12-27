import { DirectionProvider, Field, FieldLabel, Textarea } from "@soraui/react";

export default function TextareaRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Field style={{ maxWidth: "20rem" }}>
        <FieldLabel htmlFor="rtl-message">رسالتك</FieldLabel>
        <Textarea id="rtl-message" placeholder="اكتب رسالتك هنا" rows={4} />
      </Field>
    </DirectionProvider>
  );
}
