import { FolderPlus } from "lucide-react";
import {
  Button,
  DirectionProvider,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@soraui/react";

export default function EmptyRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Empty variant="outline">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderPlus size={20} />
          </EmptyMedia>
          <EmptyTitle>لا توجد مشاريع</EmptyTitle>
          <EmptyDescription>أنشئ مشروعك الأول للبدء.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>إنشاء مشروع</Button>
        </EmptyContent>
      </Empty>
    </DirectionProvider>
  );
}
