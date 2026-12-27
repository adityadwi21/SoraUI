import { Check } from "lucide-react";
import { Badge, DirectionProvider } from "@soraui/react";

export default function BadgeRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <Badge>
          <Check size={12} /> مؤكد
        </Badge>
        <Badge variant="outline">قيد الانتظار</Badge>
      </div>
    </DirectionProvider>
  );
}
