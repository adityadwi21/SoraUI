import { useEffect, useState } from "react";
import { CommandItem, CommandPalette, Typography } from "@soraui/react";

export default function CommandPaletteShortcut() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "j" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen(true);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <Typography variant="muted">Press Ctrl + J</Typography>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        placeholder="Find an action"
      >
        <CommandItem onSelect={() => setOpen(false)}>New invoice</CommandItem>
        <CommandItem onSelect={() => setOpen(false)}>
          Find a customer
        </CommandItem>
        <CommandItem disabled>Export (owners only)</CommandItem>
      </CommandPalette>
    </>
  );
}
