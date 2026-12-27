import { Save } from "lucide-react";
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@soraui/react";

export default function TooltipIconButtonExample() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Save">
          <Save size={16} />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Save, Ctrl + S</TooltipContent>
    </Tooltip>
  );
}
