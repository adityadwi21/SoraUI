import { Label, Textarea, Typography } from "@soraui/react";

export default function TextareaInvalidExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "360px",
      }}
    >
      <Label htmlFor="refund-reason">Reason for the refund</Label>
      <Textarea
        id="refund-reason"
        error
        defaultValue="Broken"
        aria-describedby="refund-reason-error"
      />
      <Typography
        id="refund-reason-error"
        variant="body-sm"
        style={{ color: "var(--ui-destructive)" }}
      >
        Write at least 20 characters.
      </Typography>
    </div>
  );
}
