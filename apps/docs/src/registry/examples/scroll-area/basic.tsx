import { ScrollArea } from "@soraui/react";

export default function ScrollAreaBasicExample() {
  return (
    <ScrollArea
      style={{
        height: "12rem",
        width: "12rem",
        border: "1px solid var(--ui-border)",
        borderRadius: "var(--ui-radius)",
      }}
      aria-label="Versions"
    >
      <div style={{ padding: "1rem", fontSize: "0.875rem" }}>
        {Array.from({ length: 30 }, (_, index) => (
          <div
            key={index}
            style={{
              paddingBlock: "0.5rem",
              borderBottom: "1px solid var(--ui-border)",
            }}
          >
            Version 1.{30 - index}.0
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
