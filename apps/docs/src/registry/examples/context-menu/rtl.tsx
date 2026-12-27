import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  DirectionProvider,
} from "@soraui/react";

export default function ContextMenuRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <ContextMenu>
        <ContextMenuTrigger>
          <div
            style={{
              padding: "3rem",
              border: "1px dashed var(--ui-border)",
              borderRadius: "var(--ui-radius)",
            }}
          >
            انقر بالزر الأيمن هنا
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>
            نسخ <ContextMenuShortcut>⌘C</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>المزيد</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>حفظ الصفحة</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
    </DirectionProvider>
  );
}
