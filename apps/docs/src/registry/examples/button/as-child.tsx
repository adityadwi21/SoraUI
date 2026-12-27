import { Button } from "@soraui/react";

export default function ButtonAsChildExample() {
  return (
    <Button asChild>
      <a href="/docs/installation">Read the install guide</a>
    </Button>
  );
}
