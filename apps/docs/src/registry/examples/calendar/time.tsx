import { useState } from "react";
import {
  Calendar,
  Card,
  CardContent,
  CardFooter,
  Field,
  FieldLabel,
  Input,
} from "@soraui/react";

export default function CalendarTimeExample() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 5, 12));

  return (
    <Card style={{ width: "fit-content" }}>
      <CardContent>
        <Calendar
          mode="single"
          selected={date}
          defaultMonth={new Date(2026, 5, 1)}
          onSelect={setDate}
        />
      </CardContent>
      <CardFooter>
        <Field>
          <FieldLabel htmlFor="pickup-time">Pick-up time</FieldLabel>
          <Input id="pickup-time" type="time" defaultValue="10:30" />
        </Field>
      </CardFooter>
    </Card>
  );
}
