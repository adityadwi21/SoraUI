import { DirectionProvider, ToggleGroup, ToggleGroupItem } from "@soraui/react";

export default function ToggleGroupRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <ToggleGroup variant="outline" defaultValue="list" aria-label="العرض">
        <ToggleGroupItem value="list">قائمة</ToggleGroupItem>
        <ToggleGroupItem value="grid">شبكة</ToggleGroupItem>
      </ToggleGroup>
    </DirectionProvider>
  );
}
