import { Field, FieldLabel, Input } from "@soraui/react";

export default function InputGridExample() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "1rem",
        width: "100%",
        maxWidth: "24rem",
      }}
    >
      <Field>
        <FieldLabel htmlFor="first-name">First name</FieldLabel>
        <Input id="first-name" />
      </Field>
      <Field>
        <FieldLabel htmlFor="last-name">Last name</FieldLabel>
        <Input id="last-name" />
      </Field>
    </div>
  );
}
