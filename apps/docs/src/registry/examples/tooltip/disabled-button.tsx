import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@soraui/react";

export default function TooltipDisabledButtonExample() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span tabIndex={0} style={{ display: "inline-block" }}>
          <Button disabled>Publish</Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>Add a title first</TooltipContent>
    </Tooltip>
  );
}
