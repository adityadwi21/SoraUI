import { DirectionProvider, Field, FieldTitle, Progress } from "@soraui/react";

export default function ProgressRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Field style={{ maxWidth: "20rem" }}>
        <FieldTitle>جارٍ الرفع، 56%</FieldTitle>
        <Progress value={56} aria-label="تقدم الرفع" />
      </Field>
    </DirectionProvider>
  );
}
