import { Copy, Download, Trash2 } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@soraui/react";

export default function ContextMenuIconsExample() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        style={{
          display: "grid",
          placeItems: "center",
          width: "280px",
          height: "120px",
          border: "1px dashed var(--ui-border)",
          borderRadius: "var(--ui-radius)",
          fontSize: "0.875rem",
        }}
      >
        Right-click this photo
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Copy size={16} /> Copy
        </ContextMenuItem>
        <ContextMenuItem>
          <Download size={16} /> Download
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Trash2 size={16} /> Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
