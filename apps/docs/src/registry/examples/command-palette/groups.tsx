import { useState } from "react";
import {
  Button,
  CommandGroup,
  CommandItem,
  CommandPalette,
} from "@soraui/react";

export default function CommandPaletteGroupsExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open commands
      </Button>
      <CommandPalette open={open} onOpenChange={setOpen}>
        <CommandGroup heading="Go to">
          <CommandItem onSelect={() => setOpen(false)}>Orders</CommandItem>
          <CommandItem onSelect={() => setOpen(false)}>Customers</CommandItem>
        </CommandGroup>
        <CommandGroup heading="Create">
          <CommandItem onSelect={() => setOpen(false)}>New order</CommandItem>
        </CommandGroup>
      </CommandPalette>
    </div>
  );
}
