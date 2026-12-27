import { Field, FieldDescription, FieldLabel, Textarea } from "@soraui/react";

export default function FieldTextareaExample() {
  return (
    <Field style={{ maxWidth: "22rem" }}>
      <FieldLabel htmlFor="feedback">Feedback</FieldLabel>
      <Textarea id="feedback" rows={4} />
      <FieldDescription>Tell us what we could do better.</FieldDescription>
    </Field>
  );
}
