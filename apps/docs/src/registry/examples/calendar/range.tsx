import { Calendar } from "@soraui/react";

export default function CalendarRangeExample() {
  return (
    <Calendar
      mode="range"
      defaultMonth={new Date(2027, 0, 1)}
      defaultSelected={{
        from: new Date(2027, 0, 12),
        to: new Date(2027, 0, 16),
      }}
    />
  );
}
