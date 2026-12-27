import { CreditCard, LogOut, Settings, User } from "lucide-react";
import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownTrigger,
} from "@soraui/react";

export default function DropdownIconsExample() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">Account</Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownLabel>rina@kopi.example</DropdownLabel>
        <DropdownItem>
          <User size={16} /> Profile
        </DropdownItem>
        <DropdownItem>
          <CreditCard size={16} /> Billing
        </DropdownItem>
        <DropdownItem>
          <Settings size={16} /> Settings
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem>
          <LogOut size={16} /> Log out
        </DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
