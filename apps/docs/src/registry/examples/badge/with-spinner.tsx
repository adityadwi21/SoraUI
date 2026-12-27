import { Badge } from "@soraui/react";

export default function BadgeWithSpinnerExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      <Badge variant="outline" loading>
        Syncing
      </Badge>
      <Badge variant="destructive" loading>
        Deleting
      </Badge>
    </div>
  );
}
