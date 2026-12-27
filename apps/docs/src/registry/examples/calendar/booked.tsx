import { Calendar } from "@soraui/react";

export default function CalendarBooked() {
  const booked = [6, 7, 8, 20, 21].map((day) => new Date(2027, 0, day));

  return (
    <Calendar
      mode="single"
      defaultMonth={new Date(2027, 0, 1)}
      disabled={booked}
    />
  );
}
