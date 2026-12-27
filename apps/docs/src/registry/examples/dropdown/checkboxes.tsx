import { useState } from "react";
import {
  Button,
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownLabel,
  DropdownTrigger,
} from "@soraui/react";

export default function DropdownCheckboxesExample() {
  const [status, setStatus] = useState(true);
  const [activity, setActivity] = useState(false);

  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">View</Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownLabel>Show</DropdownLabel>
        <DropdownCheckboxItem checked={status} onCheckedChange={setStatus}>
          Status bar
        </DropdownCheckboxItem>
        <DropdownCheckboxItem checked={activity} onCheckedChange={setActivity}>
          Activity bar
        </DropdownCheckboxItem>
        <DropdownCheckboxItem disabled>Panel</DropdownCheckboxItem>
      </DropdownContent>
    </Dropdown>
  );
}
