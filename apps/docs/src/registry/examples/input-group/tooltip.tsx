import { Info } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@soraui/react";

export default function InputGroupTooltipExample() {
  return (
    <InputGroup style={{ maxWidth: "20rem" }}>
      <InputGroupInput aria-label="API key" placeholder="API key" />
      <InputGroupAddon align="inline-end">
        <Tooltip>
          <TooltipTrigger asChild>
            <InputGroupButton size="icon-xs" aria-label="Where to find it">
              <Info size={14} />
            </InputGroupButton>
          </TooltipTrigger>
          <TooltipContent>It is on the settings page.</TooltipContent>
        </Tooltip>
      </InputGroupAddon>
    </InputGroup>
  );
}
