import { DirectionProvider, Separator } from "@soraui/react";

export default function SeparatorRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          height: "1.25rem",
        }}
      >
        <span>المدونة</span>
        <Separator orientation="vertical" />
        <span>المستندات</span>
        <Separator orientation="vertical" />
        <span>المصدر</span>
      </div>
    </DirectionProvider>
  );
}
