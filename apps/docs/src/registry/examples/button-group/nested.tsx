import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button, ButtonGroup } from "@soraui/react";

export default function ButtonGroupNestedExample() {
  return (
    <ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="sm">
          1
        </Button>
        <Button variant="outline" size="sm">
          2
        </Button>
        <Button variant="outline" size="sm">
          3
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="sm" aria-label="Previous">
          <ArrowLeft size={14} />
        </Button>
        <Button variant="outline" size="sm" aria-label="Next">
          <ArrowRight size={14} />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  );
}
