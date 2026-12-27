import { Bot, ChevronDown } from "lucide-react";
import {
  Button,
  ButtonGroup,
  Field,
  FieldDescription,
  FieldLabel,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Textarea,
} from "@soraui/react";

export default function ButtonGroupPopoverExample() {
  return (
    <ButtonGroup>
      <Button variant="outline">
        <Bot size={16} /> Assistant
      </Button>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="icon" aria-label="New task">
            <ChevronDown size={16} />
          </Button>
        </PopoverTrigger>
        <PopoverContent style={{ width: "18rem" }}>
          <Field>
            <FieldLabel htmlFor="task">Task</FieldLabel>
            <Textarea id="task" placeholder="Describe the task..." />
            <FieldDescription>It starts in the background.</FieldDescription>
          </Field>
        </PopoverContent>
      </Popover>
    </ButtonGroup>
  );
}
