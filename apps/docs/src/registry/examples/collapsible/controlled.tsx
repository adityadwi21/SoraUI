import { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@soraui/react";

export default function CollapsibleControlled() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      style={{ width: "100%", maxWidth: "320px", fontSize: "0.875rem" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontWeight: 500 }}>Order #4189</span>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Hide items" : "Show items"}
          >
            <ChevronsUpDown size={16} />
          </Button>
        </CollapsibleTrigger>
      </div>
      <p style={{ margin: "0.5rem 0" }}>Gayo beans, 500 g</p>
      <CollapsibleContent>
        <p style={{ margin: "0.5rem 0" }}>Paper filters, 100 pieces</p>
        <p style={{ margin: "0.5rem 0" }}>Glass server, 600 ml</p>
      </CollapsibleContent>
    </Collapsible>
  );
}
