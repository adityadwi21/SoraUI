import { Badge, Field, FieldLabel, Input } from "@soraui/react";

export default function InputBadgeExample() {
  return (
    <Field style={{ maxWidth: "20rem" }}>
      <FieldLabel htmlFor="webhook">
        Webhook URL <Badge variant="secondary">Beta</Badge>
      </FieldLabel>
      <Input id="webhook" type="url" placeholder="https://kopi.example/hook" />
    </Field>
  );
}
