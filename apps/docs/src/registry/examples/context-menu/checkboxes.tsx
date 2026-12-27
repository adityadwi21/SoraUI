import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@soraui/react";

export default function ContextMenuCheckboxesExample() {
  const [bookmarks, setBookmarks] = useState(true);
  const [person, setPerson] = useState("rina");

  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <div
          style={{
            padding: "3rem",
            border: "1px dashed var(--ui-border)",
            borderRadius: "var(--ui-radius)",
          }}
        >
          Right-click here
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem
          checked={bookmarks}
          onCheckedChange={setBookmarks}
        >
          Show bookmarks
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel>People</ContextMenuLabel>
        <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
          <ContextMenuRadioItem value="rina">Rina</ContextMenuRadioItem>
          <ContextMenuRadioItem value="budi">Budi</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}
