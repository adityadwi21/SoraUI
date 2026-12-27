import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@soraui/react";

export default function SelectScrollableExample() {
  return (
    <Select>
      <SelectTrigger aria-label="Time" style={{ width: "200px" }}>
        <SelectValue placeholder="Pick a time" />
      </SelectTrigger>
      <SelectContent>
        {Array.from(
          { length: 24 },
          (_, hour) => `${String(hour).padStart(2, "0")}.00`,
        ).map((time) => (
          <SelectItem key={time} value={time}>
            {time}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
