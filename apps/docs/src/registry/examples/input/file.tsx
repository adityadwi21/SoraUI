import { Input, Label } from "@soraui/react";

export default function InputFileExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "320px",
      }}
    >
      <Label htmlFor="receipt">Receipt</Label>
      <Input id="receipt" type="file" accept="image/*,.pdf" />
    </div>
  );
}
