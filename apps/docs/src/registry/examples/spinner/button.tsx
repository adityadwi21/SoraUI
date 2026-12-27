import { Button, Spinner } from "@soraui/react";

export default function SpinnerButtonExample() {
  return (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
      <Button disabled>
        <Spinner aria-hidden="true" /> Saving
      </Button>
      <Button variant="outline" disabled>
        Syncing <Spinner aria-hidden="true" />
      </Button>
    </div>
  );
}
