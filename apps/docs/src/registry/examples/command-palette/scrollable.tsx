import { Command, CommandGroup, CommandItem } from "@soraui/react";

export default function CommandPaletteScrollableExample() {
  return (
    <Command style={{ maxWidth: "26rem" }}>
      {["Pages", "Customers", "Reports"].map((group) => (
        <CommandGroup key={group} heading={group}>
          {[1, 2, 3, 4, 5].map((n) => (
            <CommandItem key={n}>
              {group} {n}
            </CommandItem>
          ))}
        </CommandGroup>
      ))}
    </Command>
  );
}
