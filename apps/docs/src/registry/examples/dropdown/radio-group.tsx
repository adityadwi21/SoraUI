import { useState } from "react";
import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownLabel,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownTrigger,
} from "@soraui/react";

export default function DropdownRadioGroupExample() {
  const [position, setPosition] = useState("bottom");

  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">Panel: {position}</Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownLabel>Panel position</DropdownLabel>
        <DropdownRadioGroup value={position} onValueChange={setPosition}>
          <DropdownRadioItem value="top">Top</DropdownRadioItem>
          <DropdownRadioItem value="bottom">Bottom</DropdownRadioItem>
          <DropdownRadioItem value="right">Right</DropdownRadioItem>
        </DropdownRadioGroup>
      </DropdownContent>
    </Dropdown>
  );
}
