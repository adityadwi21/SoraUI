import { Label, Switch } from "@soraui/react";

export default function SwitchDisabledExample() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
      <Switch id="sso" disabled />
      <Label htmlFor="sso" disabled>
        Single sign-on
      </Label>
    </div>
  );
}
