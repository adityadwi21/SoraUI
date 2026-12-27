import { Button, Input } from "@soraui/react";

export default function InputWithButtonExample() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      style={{
        display: "flex",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "360px",
      }}
    >
      <Input
        type="search"
        placeholder="Order number"
        aria-label="Order number"
      />
      <Button type="submit" variant="outline">
        Track
      </Button>
    </form>
  );
}
