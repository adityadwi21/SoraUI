import {
  Button,
  Checkbox,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
} from "@soraui/react";

export default function FieldBasicExample() {
  return (
    <form style={{ width: "100%", maxWidth: "26rem" }}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Payment</FieldLegend>
          <FieldDescription>
            Your card is charged when the order ships.
          </FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="card-name">Name on card</FieldLabel>
              <Input id="card-name" autoComplete="cc-name" />
            </Field>
            <Field>
              <FieldLabel htmlFor="card-number">Card number</FieldLabel>
              <Input
                id="card-number"
                inputMode="numeric"
                autoComplete="cc-number"
              />
              <FieldDescription>The 16 digits on the front.</FieldDescription>
            </Field>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <Field orientation="horizontal">
          <Checkbox id="same-address" defaultChecked />
          <FieldLabel htmlFor="same-address">
            Send it to my billing address
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Button type="submit">Pay</Button>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
