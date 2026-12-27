import {
  FieldDescription,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@soraui/react";

export default function RadioGroupFieldsetExample() {
  return (
    <FieldSet style={{ maxWidth: "20rem" }}>
      <FieldLegend variant="label">Billing period</FieldLegend>
      <FieldDescription>You can change this later.</FieldDescription>
      <RadioGroup defaultValue="monthly">
        <RadioGroupItem value="monthly">Monthly</RadioGroupItem>
        <RadioGroupItem value="yearly">Yearly</RadioGroupItem>
      </RadioGroup>
    </FieldSet>
  );
}
