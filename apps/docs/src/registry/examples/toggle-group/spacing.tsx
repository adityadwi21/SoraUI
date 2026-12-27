import { ToggleGroup, ToggleGroupItem } from "@soraui/react";

export default function ToggleGroupSpacingExample() {
  return (
    <ToggleGroup
      type="multiple"
      variant="outline"
      size="sm"
      spacing={2}
      aria-label="Filters"
    >
      <ToggleGroupItem value="starred">Starred</ToggleGroupItem>
      <ToggleGroupItem value="unread">Unread</ToggleGroupItem>
      <ToggleGroupItem value="archived">Archived</ToggleGroupItem>
    </ToggleGroup>
  );
}
