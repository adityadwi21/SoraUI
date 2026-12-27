import { Typography } from "@soraui/react";

export default function TypographyTextExample() {
  return (
    <div style={{ display: "grid", gap: "0.75rem", maxWidth: "32rem" }}>
      <Typography variant="lead">
        A short introduction in larger text.
      </Typography>
      <Typography variant="body">Normal text for most of the page.</Typography>
      <Typography variant="muted">Less important details.</Typography>
      <Typography variant="body">
        Run{" "}
        <Typography as="span" variant="code">
          npm install
        </Typography>{" "}
        first.
      </Typography>
    </div>
  );
}
