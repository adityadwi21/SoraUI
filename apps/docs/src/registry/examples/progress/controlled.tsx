import { useState } from "react";
import { Progress, Slider } from "@soraui/react";

export default function ProgressControlled() {
  const [value, setValue] = useState(40);

  return (
    <div
      style={{ display: "grid", gap: "1rem", width: "100%", maxWidth: "320px" }}
    >
      <Progress aria-label="Profile completed" value={value} />
      <Slider
        aria-label="Change the progress"
        value={value}
        onValueChange={setValue}
      />
    </div>
  );
}
