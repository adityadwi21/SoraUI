import { useState } from "react";
import { Label, Switch } from "@soraui/react";

export default function SwitchControlled() {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
      <Switch id="shop-open" checked={open} onCheckedChange={setOpen} />
      <Label htmlFor="shop-open">
        {open ? "Taking orders" : "Closed for now"}
      </Label>
    </div>
  );
}
