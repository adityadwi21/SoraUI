import { useState } from "react";
import { Badge, Button } from "@soraui/react";

export default function BadgeRemovable() {
  const [filters, setFilters] = useState(["Unpaid", "This month", "Jakarta"]);

  if (filters.length === 0)
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setFilters(["Unpaid", "This month", "Jakarta"])}
      >
        Reset filters
      </Button>
    );

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      {filters.map((filter) => (
        <Badge
          key={filter}
          variant="secondary"
          onRemove={() => setFilters(filters.filter((name) => name !== filter))}
        >
          {filter}
        </Badge>
      ))}
    </div>
  );
}
