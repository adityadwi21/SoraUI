import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@soraui/react";

export default function ResizableHandleExample() {
  return (
    <ResizablePanelGroup
      style={{
        height: "10rem",
        maxWidth: "28rem",
        border: "1px solid var(--ui-border)",
        borderRadius: "var(--ui-radius)",
      }}
    >
      <ResizablePanel defaultSize={50}>
        <div style={{ padding: "1.5rem" }}>Before</div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize" />
      <ResizablePanel defaultSize={50}>
        <div style={{ padding: "1.5rem" }}>After</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
