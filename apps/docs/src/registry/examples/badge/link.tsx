import { Badge } from "@soraui/react";

export default function BadgeLinkExample() {
  return (
    <Badge asChild variant="outline">
      <a href="/docs/changelog">Changelog</a>
    </Badge>
  );
}
