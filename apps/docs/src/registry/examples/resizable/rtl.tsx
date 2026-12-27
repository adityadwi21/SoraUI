import {
  DirectionProvider,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@soraui/react";

export default function ResizableRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <ResizablePanelGroup
        style={{
          height: "10rem",
          maxWidth: "28rem",
          border: "1px solid var(--ui-border)",
          borderRadius: "var(--ui-radius)",
        }}
      >
        <ResizablePanel defaultSize={35}>
          <div style={{ padding: "1rem" }}>الملفات</div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="تغيير الحجم" />
        <ResizablePanel defaultSize={65}>
          <div style={{ padding: "1rem" }}>المحتوى</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </DirectionProvider>
  );
}
