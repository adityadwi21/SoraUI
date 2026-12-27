import { Bold, Italic, Underline } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@soraui/react";

export default function ToggleGroupBasicExample() {
  return (
    <ToggleGroup type="multiple" variant="outline" aria-label="Text style">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic size={16} />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline size={16} />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
