import { useState } from "react";
import {
  DatePicker,
  Field,
  FieldGroup,
  FieldLabel,
  FieldTitle,
  Input,
} from "@soraui/react";

export default function DatePickerTimeExample() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <FieldGroup style={{ flexDirection: "row", maxWidth: "24rem" }}>
      <Field>
        <FieldTitle>Date</FieldTitle>
        <DatePicker value={date} onValueChange={setDate} aria-label="Date" />
      </Field>
      <Field>
        <FieldLabel htmlFor="picker-time">Time</FieldLabel>
        <Input id="picker-time" type="time" defaultValue="10:30" />
      </Field>
    </FieldGroup>
  );
}
