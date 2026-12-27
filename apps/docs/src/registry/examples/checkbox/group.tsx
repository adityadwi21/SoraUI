import { useState } from "react";
import { Checkbox, Label } from "@soraui/react";

export default function CheckboxGroup() {
  const days = ["Monday", "Wednesday", "Friday"];
  const [picked, setPicked] = useState(["Monday"]);
  const all =
    picked.length === days.length
      ? true
      : picked.length > 0
        ? "indeterminate"
        : false;

  return (
    <fieldset
      style={{
        display: "grid",
        gap: "0.75rem",
        border: 0,
        margin: 0,
        padding: 0,
      }}
    >
      <legend
        style={{
          marginBottom: "0.75rem",
          fontWeight: 500,
          fontSize: "0.875rem",
        }}
      >
        Delivery days
      </legend>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <Checkbox
          id="day-all"
          checked={all}
          onCheckedChange={(checked) =>
            setPicked(
              checked === true && picked.length < days.length ? days : [],
            )
          }
        />
        <Label htmlFor="day-all">All days</Label>
      </div>
      {days.map((day) => (
        <div
          key={day}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            paddingInlineStart: "1.5rem",
          }}
        >
          <Checkbox
            id={`day-${day}`}
            checked={picked.includes(day)}
            onCheckedChange={(checked) =>
              setPicked(
                checked
                  ? [...picked, day]
                  : picked.filter((name) => name !== day),
              )
            }
          />
          <Label htmlFor={`day-${day}`}>{day}</Label>
        </div>
      ))}
    </fieldset>
  );
}
