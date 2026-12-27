import {
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@soraui/react";

export default function FieldRadioExample() {
  return (
    <FieldSet style={{ maxWidth: "22rem" }}>
      <FieldLegend variant="label">Plan</FieldLegend>
      <RadioGroup defaultValue="monthly">
        <RadioGroupItem value="monthly">Monthly, Rp 99.000</RadioGroupItem>
        <RadioGroupItem value="yearly">Yearly, Rp 990.000</RadioGroupItem>
      </RadioGroup>
    </FieldSet>
  );
}
