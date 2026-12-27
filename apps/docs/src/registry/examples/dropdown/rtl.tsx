import {
  Button,
  DirectionProvider,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownShortcut,
  DropdownSub,
  DropdownSubContent,
  DropdownSubTrigger,
  DropdownTrigger,
} from "@soraui/react";

export default function DropdownRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Dropdown>
        <DropdownTrigger asChild>
          <Button variant="outline">القائمة</Button>
        </DropdownTrigger>
        <DropdownContent>
          <DropdownItem>
            الملف الشخصي <DropdownShortcut>⌘P</DropdownShortcut>
          </DropdownItem>
          <DropdownSub>
            <DropdownSubTrigger>دعوة</DropdownSubTrigger>
            <DropdownSubContent>
              <DropdownItem>البريد الإلكتروني</DropdownItem>
              <DropdownItem>رابط</DropdownItem>
            </DropdownSubContent>
          </DropdownSub>
        </DropdownContent>
      </Dropdown>
    </DirectionProvider>
  );
}
