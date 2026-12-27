import { Checkbox, Label } from "@soraui/react";

export default function CheckboxDisabledExample() {
  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <Checkbox id="locked-off" disabled />
        <Label htmlFor="locked-off" disabled>
          Priority support
        </Label>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <Checkbox id="locked-on" disabled defaultChecked />
        <Label htmlFor="locked-on" disabled>
          Security alerts
        </Label>
      </div>
    </div>
  );
}
