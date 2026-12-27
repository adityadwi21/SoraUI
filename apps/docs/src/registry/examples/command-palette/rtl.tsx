import {
  Command,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  DirectionProvider,
} from "@soraui/react";

export default function CommandPaletteRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Command
        placeholder="ابحث..."
        emptyText="لا توجد نتائج"
        style={{ maxWidth: "24rem" }}
      >
        <CommandGroup heading="الإعدادات">
          <CommandItem>
            الملف الشخصي <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>الفواتير</CommandItem>
        </CommandGroup>
      </Command>
    </DirectionProvider>
  );
}
