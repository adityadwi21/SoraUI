import { FilePlus, Folder, Save } from "lucide-react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@soraui/react";

export default function MenubarIconsExample() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <FilePlus size={16} /> New file
          </MenubarItem>
          <MenubarItem>
            <Folder size={16} /> Open folder
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <Save size={16} /> Save
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
