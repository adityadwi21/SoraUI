import {
  DirectionProvider,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from "@soraui/react";

export default function MenubarRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>ملف</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              جديد <MenubarShortcut>⌘T</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>طباعة</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>تحرير</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>تراجع</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </DirectionProvider>
  );
}
