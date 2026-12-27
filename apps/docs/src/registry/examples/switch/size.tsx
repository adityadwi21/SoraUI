import { Switch } from "@soraui/react";

export default function SwitchSizeExample() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <Switch size="sm" aria-label="Small" defaultChecked />
      <Switch aria-label="Default" defaultChecked />
    </div>
  );
}
