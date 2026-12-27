import {
  Bubble,
  BubbleContent,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@soraui/react";

export default function BubbleTooltipExample() {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Bubble variant="muted">
          <BubbleContent>See you at nine.</BubbleContent>
        </Bubble>
      </TooltipTrigger>
      <TooltipContent>Sent today at 16.20</TooltipContent>
    </Tooltip>
  );
}
