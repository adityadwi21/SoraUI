import { DatePicker, Label } from "@soraui/react";

export default function DatePickerBirthdayExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "280px",
      }}
    >
      <Label>Date of birth</Label>
      <DatePicker placeholder="Pick a date" maxDate={new Date()} />
    </div>
  );
}
