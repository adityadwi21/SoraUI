import { useState } from "react";
import { Button, Calendar } from "@soraui/react";

export default function CalendarPresets() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [month, setMonth] = useState(new Date());

  function pick(days: number) {
    const next = new Date();
    next.setDate(next.getDate() + days);
    setDate(next);
    setMonth(next);
  }

  return (
    <div style={{ display: "grid", gap: "0.75rem", justifyItems: "center" }}>
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        month={month}
        onMonthChange={setMonth}
      />
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <Button variant="outline" size="sm" onClick={() => pick(0)}>
          Today
        </Button>
        <Button variant="outline" size="sm" onClick={() => pick(1)}>
          Tomorrow
        </Button>
        <Button variant="outline" size="sm" onClick={() => pick(7)}>
          In a week
        </Button>
      </div>
    </div>
  );
}
