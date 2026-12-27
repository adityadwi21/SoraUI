import { Label, Textarea, Typography } from "@soraui/react";

export default function TextareaFieldExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "360px",
      }}
    >
      <Label htmlFor="courier-note">Note for the courier</Label>
      <Textarea
        id="courier-note"
        placeholder="Leave it with the guard"
        aria-describedby="courier-note-help"
      />
      <Typography id="courier-note-help" variant="muted">
        Printed on the shipping label.
      </Typography>
    </div>
  );
}
