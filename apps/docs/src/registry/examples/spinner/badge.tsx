import { Badge, Spinner } from "@soraui/react";

export default function SpinnerBadgeExample() {
  return (
    <div style={{ display: "flex", gap: "0.75rem" }}>
      <Badge>
        <Spinner size={12} /> Syncing
      </Badge>
      <Badge variant="outline">
        <Spinner size={12} /> Updating
      </Badge>
    </div>
  );
}
