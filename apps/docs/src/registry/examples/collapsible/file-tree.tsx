import { File, Folder } from "lucide-react";
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@soraui/react";

export default function CollapsibleFileTreeExample() {
  return (
    <div style={{ width: "100%", maxWidth: "18rem", fontSize: "0.875rem" }}>
      <Collapsible defaultOpen>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            <Folder size={16} /> src
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div
            style={{
              display: "grid",
              justifyItems: "start",
              paddingInlineStart: "1.25rem",
            }}
          >
            <Collapsible>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Folder size={16} /> components
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div style={{ paddingInlineStart: "1.25rem" }}>
                  <Button variant="ghost" size="sm">
                    <File size={16} /> button.tsx
                  </Button>
                </div>
              </CollapsibleContent>
            </Collapsible>
            <Button variant="ghost" size="sm">
              <File size={16} /> index.ts
            </Button>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
