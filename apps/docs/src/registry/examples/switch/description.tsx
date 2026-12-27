import { Label, Switch, Typography } from "@soraui/react";

export default function SwitchDescriptionExample() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1.5rem",
        width: "100%",
        maxWidth: "380px",
      }}
    >
      <div style={{ display: "grid", gap: "0.25rem" }}>
        <Label htmlFor="low-stock">Low stock alerts</Label>
        <Typography id="low-stock-help" variant="muted">
          Email me when fewer than 5 are left.
        </Typography>
      </div>
      <Switch id="low-stock" aria-describedby="low-stock-help" defaultChecked />
    </div>
  );
}
