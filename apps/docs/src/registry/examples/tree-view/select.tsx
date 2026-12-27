import { useState } from "react";
import { TreeView, Typography } from "@soraui/react";

export default function TreeViewSelect() {
  const [selected, setSelected] = useState("Nothing yet");

  return (
    <div style={{ display: "grid", gap: "0.75rem", width: "240px" }}>
      <TreeView
        onSelectNode={(node) => setSelected(String(node.label))}
        items={[
          {
            id: "drinks",
            label: "Drinks",
            children: [
              { id: "coffee", label: "Coffee" },
              { id: "tea", label: "Tea" },
            ],
          },
          { id: "snacks", label: "Snacks" },
        ]}
      />
      <Typography variant="muted" aria-live="polite">
        Selected: {selected}
      </Typography>
    </div>
  );
}
