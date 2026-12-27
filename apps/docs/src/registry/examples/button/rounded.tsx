import { ArrowUp } from "lucide-react";
import { Button } from "@soraui/react";

export default function ButtonRoundedExample() {
  return (
    <div style={{ display: "flex", gap: "0.75rem" }}>
      <Button rounded>Get started</Button>
      <Button rounded size="icon" variant="outline" aria-label="Scroll to top">
        <ArrowUp size={16} />
      </Button>
    </div>
  );
}
