import { BadgeCheck, Bookmark } from "lucide-react";
import { Badge } from "@soraui/react";

export default function BadgeWithIconExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      <Badge variant="secondary" leftIcon={<BadgeCheck size={12} />}>
        Verified
      </Badge>
      <Badge variant="outline" rightIcon={<Bookmark size={12} />}>
        Saved
      </Badge>
    </div>
  );
}
