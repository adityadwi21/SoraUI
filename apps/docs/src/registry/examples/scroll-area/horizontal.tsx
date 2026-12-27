import { ScrollArea } from "@soraui/react";

export default function ScrollAreaHorizontalExample() {
  return (
    <ScrollArea
      orientation="horizontal"
      aria-label="Swatches"
      style={{ width: "100%", maxWidth: "24rem" }}
    >
      <div
        style={{
          display: "flex",
          gap: "0.75rem",
          width: "max-content",
          padding: "0.75rem",
        }}
      >
        {["Sky", "Rose", "Mint", "Sand", "Ocean", "Plum", "Clay"].map(
          (name) => (
            <div
              key={name}
              style={{
                display: "grid",
                placeItems: "center",
                width: "7rem",
                height: "5rem",
                borderRadius: "var(--ui-radius)",
                background: "var(--ui-muted)",
              }}
            >
              {name}
            </div>
          ),
        )}
      </div>
    </ScrollArea>
  );
}
