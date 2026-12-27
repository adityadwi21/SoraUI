import {
  Button,
  Input,
  Label,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@soraui/react";

export default function PopoverFormExample() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Set size</Button>
      </PopoverTrigger>
      <PopoverContent trapFocus style={{ width: "260px" }}>
        <div style={{ display: "grid", gap: "0.75rem" }}>
          <div style={{ display: "grid", gap: "0.375rem" }}>
            <Label htmlFor="size-width">Width</Label>
            <Input id="size-width" size="sm" defaultValue="100%" />
          </div>
          <div style={{ display: "grid", gap: "0.375rem" }}>
            <Label htmlFor="size-height">Height</Label>
            <Input id="size-height" size="sm" defaultValue="24px" />
          </div>
          <PopoverClose asChild>
            <Button size="sm">Apply</Button>
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
}
