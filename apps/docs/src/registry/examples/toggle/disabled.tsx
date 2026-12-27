import { Underline } from "lucide-react";
import { Toggle } from "@soraui/react";

export default function ToggleDisabledExample() {
  return (
    <Toggle disabled aria-label="Underline">
      <Underline size={16} /> Underline
    </Toggle>
  );
}
