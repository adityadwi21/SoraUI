import { ChevronDown, Settings, User } from "lucide-react";
import {
  Button,
  DirectionProvider,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownShortcut,
  DropdownTrigger,
} from "@soraui/react";

export default function DirectionPortalExample() {
  return (
    <DirectionProvider dir="rtl">
      <Dropdown>
        <DropdownTrigger asChild>
          <Button variant="outline">
            الحساب <ChevronDown size={16} />
          </Button>
        </DropdownTrigger>
        <DropdownContent>
          <DropdownItem>
            <User size={16} /> الملف الشخصي
          </DropdownItem>
          <DropdownItem>
            <Settings size={16} /> الإعدادات{" "}
            <DropdownShortcut>⌘S</DropdownShortcut>
          </DropdownItem>
        </DropdownContent>
      </Dropdown>
    </DirectionProvider>
  );
}
