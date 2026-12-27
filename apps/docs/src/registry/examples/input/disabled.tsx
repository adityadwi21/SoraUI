import { Input, Label } from "@soraui/react";

export default function InputDisabledExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "320px",
      }}
    >
      <Label htmlFor="workspace-url" disabled>
        Workspace URL
      </Label>
      <Input id="workspace-url" value="rumah-kopi" readOnly disabled />
    </div>
  );
}
