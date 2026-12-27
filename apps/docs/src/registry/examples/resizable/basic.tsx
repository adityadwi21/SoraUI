import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@soraui/react";

export default function ResizableBasicExample() {
  return (
    <ResizablePanelGroup
      style={{
        height: "14rem",
        maxWidth: "32rem",
        border: "1px solid var(--ui-border)",
        borderRadius: "var(--ui-radius)",
      }}
    >
      <ResizablePanel defaultSize={35} minSize={20}>
        <div style={{ padding: "1.5rem" }}>Files</div>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize the file list" />
      <ResizablePanel defaultSize={65}>
        <div style={{ padding: "1.5rem" }}>Editor</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
