import { useState } from "react";
import { Label, NumberInput, Typography } from "@soraui/react";

export default function NumberInputField() {
  const [guests, setGuests] = useState(2);

  return (
    <div style={{ display: "grid", gap: "0.5rem", width: "180px" }}>
      <Label htmlFor="guests">Guests</Label>
      <NumberInput
        id="guests"
        min={1}
        max={8}
        value={guests}
        onValueChange={setGuests}
      />
      <Typography variant="muted">Tables seat up to 8.</Typography>
    </div>
  );
}
