import { Input, Label } from "@soraui/react";

export default function InputInvalidExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "320px",
      }}
    >
      <Label htmlFor="work-email">Work email</Label>
      <Input
        id="work-email"
        type="email"
        defaultValue="rina@kopi"
        errorMessage="Add the rest of the domain, such as kopi.example."
      />
    </div>
  );
}
