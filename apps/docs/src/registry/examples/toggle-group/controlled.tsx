import { useState } from "react";
import {
  Field,
  FieldDescription,
  FieldTitle,
  ToggleGroup,
  ToggleGroupItem,
} from "@soraui/react";

export default function ToggleGroupControlledExample() {
  const [weight, setWeight] = useState("400");

  return (
    <Field style={{ maxWidth: "20rem" }}>
      <FieldTitle>Font weight</FieldTitle>
      {/* An empty value means the active item was pressed again */}
      <ToggleGroup
        variant="outline"
        value={weight}
        onValueChange={(next) => next && setWeight(next)}
        aria-label="Font weight"
      >
        {["300", "400", "500", "700"].map((option) => (
          <ToggleGroupItem
            key={option}
            value={option}
            style={{ fontWeight: Number(option) }}
          >
            {option}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <FieldDescription>The text uses weight {weight}.</FieldDescription>
    </Field>
  );
}
