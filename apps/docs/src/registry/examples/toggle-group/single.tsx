import { ToggleGroup, ToggleGroupItem } from "@soraui/react";

export default function ToggleGroupSingleExample() {
  return (
    <ToggleGroup variant="outline" defaultValue="week" aria-label="Period">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  );
}
