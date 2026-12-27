import { Minus, Plus } from "lucide-react";
import { Button, ButtonGroup } from "@soraui/react";

export default function ButtonGroupOrientationExample() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <Plus size={16} />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <Minus size={16} />
      </Button>
    </ButtonGroup>
  );
}
