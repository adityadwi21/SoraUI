import { RadioGroup, RadioGroupItem } from "@soraui/react";

export default function RadioGroupDisabledExample() {
  return (
    <RadioGroup defaultValue="transfer" aria-label="Payment">
      <RadioGroupItem value="transfer">Bank transfer</RadioGroupItem>
      <RadioGroupItem value="cod" disabled>
        Cash on delivery
      </RadioGroupItem>
    </RadioGroup>
  );
}
