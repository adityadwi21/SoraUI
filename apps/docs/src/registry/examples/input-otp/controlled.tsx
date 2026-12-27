import { useState } from "react";
import { InputOTP, Typography } from "@soraui/react";

export default function InputOTPControlled() {
  const [code, setCode] = useState("");

  return (
    <div style={{ display: "grid", gap: "0.75rem", justifyItems: "center" }}>
      <InputOTP value={code} onValueChange={setCode} aria-label="Code" />
      <Typography variant="muted" aria-live="polite">
        {code.length < 6
          ? `${6 - code.length} digits to go`
          : `You entered ${code}`}
      </Typography>
    </div>
  );
}
