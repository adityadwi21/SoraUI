import { NumberInput } from "@soraui/react";

export default function NumberInputDecimalExample() {
  return (
    <NumberInput
      aria-label="Weight in kilograms"
      min={0}
      step={0.5}
      defaultValue={1.5}
      style={{ maxWidth: "160px" }}
    />
  );
}
