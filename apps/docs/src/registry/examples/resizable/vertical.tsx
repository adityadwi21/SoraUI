import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@soraui/react";

export default function ResizableVerticalExample() {
  return (
    <ResizablePanelGroup
      orientation="vertical"
      style={{
        height: "14rem",
        maxWidth: "24rem",
        border: "1px solid var(--ui-border)",
        borderRadius: "var(--ui-radius)",
      }}
    >
      <ResizablePanel defaultSize={30}>
        <div style={{ padding: "1rem" }}>Header</div>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize the header" />
      <ResizablePanel defaultSize={70}>
        <div style={{ padding: "1rem" }}>Content</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
