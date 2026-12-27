import { Typography } from "@soraui/react";

export default function TypographyHeadingsExample() {
  return (
    <div style={{ display: "grid", gap: "0.5rem" }}>
      <Typography variant="h1">Brewing at home</Typography>
      <Typography variant="h2">What you need</Typography>
      <Typography variant="h3">Water</Typography>
      <Typography variant="h4">Temperature</Typography>
    </div>
  );
}
