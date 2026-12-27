import { Spinner } from "@soraui/react";

export default function SpinnerColorExample() {
  return (
    <div style={{ display: "flex", gap: "1.5rem" }}>
      <Spinner size={24} style={{ color: "var(--ui-primary)" }} />
      <Spinner size={24} style={{ color: "var(--ui-destructive)" }} />
      <Spinner size={24} style={{ color: "var(--ui-muted-foreground)" }} />
    </div>
  );
}
