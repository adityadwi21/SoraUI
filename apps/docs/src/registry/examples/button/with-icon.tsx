import { ArrowRight, GitBranch } from "lucide-react";
import { Button } from "@soraui/react";

export default function ButtonWithIconExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      <Button variant="outline">
        <GitBranch size={16} /> New branch
      </Button>
      <Button>
        Continue <ArrowRight size={16} />
      </Button>
    </div>
  );
}
