import { Input, Label, Typography } from "@soraui/react";

export default function InputFieldExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "320px",
      }}
    >
      <Label htmlFor="username">Username</Label>
      <Input
        id="username"
        placeholder="rina.w"
        aria-describedby="username-help"
      />
      <Typography id="username-help" variant="muted">
        3 to 20 letters, numbers or dots.
      </Typography>
    </div>
  );
}
