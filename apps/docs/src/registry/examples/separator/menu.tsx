import { Separator, Typography } from "@soraui/react";

export default function SeparatorMenuExample() {
  return (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        height: "2.75rem",
        fontSize: "0.875rem",
      }}
    >
      <div>
        <div style={{ fontWeight: 500 }}>Account</div>
        <Typography variant="muted">Name, email</Typography>
      </div>
      <Separator orientation="vertical" />
      <div>
        <div style={{ fontWeight: 500 }}>Security</div>
        <Typography variant="muted">Password, 2FA</Typography>
      </div>
    </div>
  );
}
