import { RadioGroup, RadioGroupItem } from "@soraui/react";

export default function RadioGroupHorizontalExample() {
  return (
    <RadioGroup defaultValue="m" orientation="horizontal" aria-label="Size">
      <RadioGroupItem value="s">Small</RadioGroupItem>
      <RadioGroupItem value="m">Medium</RadioGroupItem>
      <RadioGroupItem value="l">Large</RadioGroupItem>
    </RadioGroup>
  );
}
