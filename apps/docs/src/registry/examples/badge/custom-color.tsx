import { Badge } from "@soraui/react";

export default function BadgeCustomColorExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      <Badge variant="custom" color="#0f766e">
        Teal
      </Badge>
      <Badge variant="custom" color="#9d174d">
        Rose
      </Badge>
      <Badge variant="custom" color="#4d7c0f">
        Lime
      </Badge>
    </div>
  );
}
