import { Plus } from "lucide-react";
import { Button, DirectionProvider } from "@soraui/react";

export default function ButtonRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <div style={{ display: "flex", gap: "0.75rem" }}>
        <Button>
          <Plus size={16} /> إضافة
        </Button>
        <Button variant="outline">إلغاء</Button>
      </div>
    </DirectionProvider>
  );
}
