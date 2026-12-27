import { Bold, Italic } from "lucide-react";
import { Toggle } from "@soraui/react";

export default function ToggleOutlineExample() {
  return (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <Toggle variant="outline" aria-label="Italic">
        <Italic size={16} />
      </Toggle>
      <Toggle variant="outline" aria-label="Bold" defaultPressed>
        <Bold size={16} />
      </Toggle>
    </div>
  );
}
