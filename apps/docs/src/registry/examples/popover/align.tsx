import { Button, Popover, PopoverContent, PopoverTrigger } from "@soraui/react";

export default function PopoverAlignExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      {(["bottom-start", "bottom", "bottom-end"] as const).map((placement) => (
        <Popover key={placement}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              {placement}
            </Button>
          </PopoverTrigger>
          <PopoverContent placement={placement}>
            Placed at {placement}.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
