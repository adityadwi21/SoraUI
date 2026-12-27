import { Search } from "lucide-react";
import { Button, ButtonGroup, Input } from "@soraui/react";

export default function ButtonGroupInputExample() {
  return (
    <ButtonGroup style={{ maxWidth: "20rem" }}>
      <Input aria-label="Search" placeholder="Search..." />
      <Button variant="outline" size="icon" aria-label="Search">
        <Search size={16} />
      </Button>
    </ButtonGroup>
  );
}
