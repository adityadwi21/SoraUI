import { ToggleGroup, ToggleGroupItem } from "@soraui/react";

export default function ToggleGroupVerticalExample() {
  return (
    <ToggleGroup
      orientation="vertical"
      variant="outline"
      defaultValue="list"
      aria-label="View"
    >
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
      <ToggleGroupItem value="board">Board</ToggleGroupItem>
    </ToggleGroup>
  );
}
