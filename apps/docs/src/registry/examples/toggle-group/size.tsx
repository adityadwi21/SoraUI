import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@soraui/react";

export default function ToggleGroupSizeExample() {
  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      {(["sm", "default", "lg"] as const).map((size) => (
        <ToggleGroup
          key={size}
          size={size}
          variant="outline"
          defaultValue="left"
          aria-label={`Align, ${size}`}
        >
          <ToggleGroupItem value="left" aria-label="Left">
            <AlignLeft size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Center">
            <AlignCenter size={16} />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Right">
            <AlignRight size={16} />
          </ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  );
}
