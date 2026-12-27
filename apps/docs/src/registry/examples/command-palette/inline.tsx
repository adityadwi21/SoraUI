import {
  Calculator,
  CalendarDays,
  CreditCard,
  Smile,
  User,
} from "lucide-react";
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from "@soraui/react";

export default function CommandPaletteInlineExample() {
  return (
    <Command placeholder="Search settings..." style={{ maxWidth: "26rem" }}>
      <CommandGroup heading="Suggestions">
        <CommandItem>
          <CalendarDays size={16} /> Calendar
        </CommandItem>
        <CommandItem>
          <Smile size={16} /> Emoji
        </CommandItem>
        <CommandItem disabled>
          <Calculator size={16} /> Calculator
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Settings">
        <CommandItem>
          <User size={16} /> Profile <CommandShortcut>⌘P</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <CreditCard size={16} /> Billing <CommandShortcut>⌘B</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </Command>
  );
}
