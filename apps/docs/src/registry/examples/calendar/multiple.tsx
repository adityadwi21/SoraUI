import { useState } from "react";
import { Calendar } from "@soraui/react";

export default function CalendarMultipleExample() {
  const [dates, setDates] = useState<Date[]>([]);

  return (
    <div>
      <Calendar
        mode="multiple"
        selected={dates}
        onSelect={(next: Date[] | undefined) => setDates(next ?? [])}
      />
      <p role="status" style={{ textAlign: "center", fontSize: "0.875rem" }}>
        {dates.length} selected
      </p>
    </div>
  );
}
