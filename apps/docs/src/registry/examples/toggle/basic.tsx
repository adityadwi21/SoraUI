import { Bookmark } from "lucide-react";
import { Toggle } from "@soraui/react";

export default function ToggleBasicExample() {
  return (
    <Toggle aria-label="Bookmark" variant="outline">
      <Bookmark size={16} /> Bookmark
    </Toggle>
  );
}
