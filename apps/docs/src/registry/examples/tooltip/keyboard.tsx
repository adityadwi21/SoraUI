import { Save } from "lucide-react";
import {
  Button,
  Kbd,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@soraui/react";

export default function TooltipKeyboardExample() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Save">
          <Save size={16} />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        Save <Kbd>S</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}
