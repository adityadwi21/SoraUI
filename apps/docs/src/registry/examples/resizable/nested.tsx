import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@soraui/react";

export default function ResizableNestedExample() {
  return (
    <ResizablePanelGroup
      style={{
        height: "16rem",
        maxWidth: "34rem",
        border: "1px solid var(--ui-border)",
        borderRadius: "var(--ui-radius)",
      }}
    >
      <ResizablePanel defaultSize={40}>
        <div style={{ padding: "1.5rem" }}>One</div>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize columns" />
      <ResizablePanel defaultSize={60}>
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize={35}>
            <div style={{ padding: "1.5rem" }}>Two</div>
          </ResizablePanel>
          <ResizableHandle aria-label="Resize rows" />
          <ResizablePanel defaultSize={65}>
            <div style={{ padding: "1.5rem" }}>Three</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
