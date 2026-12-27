import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@soraui/react";

export default function TooltipSideExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      {(["left", "top", "bottom", "right"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline">{side}</Button>
          </TooltipTrigger>
          <TooltipContent placement={side}>Add to library</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
