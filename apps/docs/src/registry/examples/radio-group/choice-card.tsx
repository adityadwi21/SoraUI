import { useState } from "react";
import { RadioGroup, RadioGroupItem, Typography } from "@soraui/react";

export default function RadioGroupChoiceCard() {
  const [plan, setPlan] = useState("team");
  const plans = [
    { value: "solo", name: "Solo", price: "Free for one person" },
    { value: "team", name: "Team", price: "Rp90.000 per person each month" },
  ];

  return (
    <RadioGroup
      value={plan}
      onValueChange={setPlan}
      aria-label="Plan"
      style={{ width: "100%", maxWidth: "340px" }}
    >
      {plans.map(({ value, name, price }) => (
        <RadioGroupItem
          key={value}
          value={value}
          style={{
            padding: "0.875rem 1rem",
            border: `1px solid var(${plan === value ? "--ui-primary" : "--ui-border"})`,
            borderRadius: "var(--ui-radius)",
          }}
        >
          {name}
          <Typography as="span" variant="muted" style={{ display: "block" }}>
            {price}
          </Typography>
        </RadioGroupItem>
      ))}
    </RadioGroup>
  );
}
