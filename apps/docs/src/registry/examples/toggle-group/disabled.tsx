import { AlignLeft, AlignRight } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@soraui/react";

export default function ToggleGroupDisabledExample() {
  return (
    <ToggleGroup disabled variant="outline" aria-label="Alignment">
      <ToggleGroupItem value="left" aria-label="Left">
        <AlignLeft size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Right">
        <AlignRight size={16} />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
