import { Button, Input, Label } from "@soraui/react";

export default function InputFormExample() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      style={{ display: "grid", gap: "1rem", width: "100%", maxWidth: "360px" }}
    >
      <div style={{ display: "grid", gap: "0.5rem" }}>
        <Label htmlFor="form-name" required>
          Name
        </Label>
        <Input id="form-name" autoComplete="name" required />
      </div>
      <div style={{ display: "grid", gap: "0.5rem" }}>
        <Label htmlFor="form-phone">Phone</Label>
        <Input
          id="form-phone"
          type="tel"
          autoComplete="tel"
          placeholder="0812 3456 7890"
        />
      </div>
      <div
        style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}
      >
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
