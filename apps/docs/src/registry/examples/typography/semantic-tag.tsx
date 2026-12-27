import { Typography } from "@soraui/react";

export default function TypographySemanticTagExample() {
  return (
    <div style={{ display: "grid", gap: "0.25rem" }}>
      <Typography variant="h4" as="h2">
        Looks like h4, is an h2
      </Typography>
      <Typography variant="caption" as="p">
        Keeps the heading order right for screen readers.
      </Typography>
    </div>
  );
}
