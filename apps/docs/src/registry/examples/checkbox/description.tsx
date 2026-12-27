import { Checkbox, Label, Typography } from "@soraui/react";

export default function CheckboxDescriptionExample() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "0.75rem",
        maxWidth: "360px",
      }}
    >
      <Checkbox id="weekly-report" aria-describedby="weekly-report-help" />
      <div style={{ display: "grid", gap: "0.25rem" }}>
        <Label htmlFor="weekly-report">Weekly report</Label>
        <Typography id="weekly-report-help" variant="muted">
          Sales and stock, every Monday at 08.00.
        </Typography>
      </div>
    </div>
  );
}
