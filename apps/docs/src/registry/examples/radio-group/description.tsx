import { RadioGroup, RadioGroupItem, Typography } from "@soraui/react";

export default function RadioGroupDescriptionExample() {
  return (
    <RadioGroup defaultValue="regular" aria-label="Shipping">
      <RadioGroupItem value="regular">
        Regular
        <Typography as="span" variant="muted" style={{ display: "block" }}>
          3 to 5 days, Rp12.000
        </Typography>
      </RadioGroupItem>
      <RadioGroupItem value="next-day">
        Next day
        <Typography as="span" variant="muted" style={{ display: "block" }}>
          Order before 14.00, Rp28.000
        </Typography>
      </RadioGroupItem>
    </RadioGroup>
  );
}
