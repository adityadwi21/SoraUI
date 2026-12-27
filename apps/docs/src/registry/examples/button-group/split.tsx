import { Clock } from "lucide-react";
import { Button, ButtonGroup, ButtonGroupSeparator } from "@soraui/react";

export default function ButtonGroupSplitExample() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Publish</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="icon" aria-label="Schedule">
        <Clock size={16} />
      </Button>
    </ButtonGroup>
  );
}
