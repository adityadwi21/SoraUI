import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
} from "@soraui/react";

export default function FieldFieldsetExample() {
  return (
    <FieldSet style={{ maxWidth: "26rem" }}>
      <FieldLegend>Address</FieldLegend>
      <FieldDescription>Where should we send the order?</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="street">Street</FieldLabel>
          <Input id="street" autoComplete="street-address" />
        </Field>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
          }}
        >
          <Field>
            <FieldLabel htmlFor="city">City</FieldLabel>
            <Input id="city" />
          </Field>
          <Field>
            <FieldLabel htmlFor="postcode">Postcode</FieldLabel>
            <Input id="postcode" inputMode="numeric" />
          </Field>
        </div>
      </FieldGroup>
    </FieldSet>
  );
}
