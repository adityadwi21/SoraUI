import { Button, ButtonGroup } from "@soraui/react";

export default function ButtonGroupSizeExample() {
  return (
    <div style={{ display: "grid", gap: "1rem", justifyItems: "start" }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <ButtonGroup key={size}>
          <Button variant="outline" size={size}>
            Back
          </Button>
          <Button variant="outline" size={size}>
            Next
          </Button>
        </ButtonGroup>
      ))}
    </div>
  );
}
