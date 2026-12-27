import { ArrowUp, Plus } from "lucide-react";
import { Button } from "@soraui/react";

export default function ButtonIconExample() {
  return (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      <Button variant="outline" size="icon" aria-label="Go up">
        <ArrowUp size={16} />
      </Button>
      <Button variant="outline" size="icon" rounded aria-label="Add item">
        <Plus size={16} />
      </Button>
    </div>
  );
}
