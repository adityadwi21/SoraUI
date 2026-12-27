import { useState } from "react";
import { DatePicker, Label } from "@soraui/react";

export default function DatePickerRange() {
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);

  return (
    <div
      style={{ display: "grid", gap: "1rem", width: "100%", maxWidth: "280px" }}
    >
      <div style={{ display: "grid", gap: "0.5rem" }}>
        <Label>Check-in</Label>
        <DatePicker
          value={start}
          onValueChange={setStart}
          placeholder="Check-in date"
        />
      </div>
      <div style={{ display: "grid", gap: "0.5rem" }}>
        <Label>Check-out</Label>
        <DatePicker
          value={end}
          onValueChange={setEnd}
          placeholder="Check-out date"
          disabled={!start}
          {...(start && { minDate: start })}
        />
      </div>
    </div>
  );
}
