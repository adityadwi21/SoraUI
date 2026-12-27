import {
  Button,
  DirectionProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@soraui/react";

export default function TooltipRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">إضافة</Button>
        </TooltipTrigger>
        <TooltipContent placement="right">أضف إلى المكتبة</TooltipContent>
      </Tooltip>
    </DirectionProvider>
  );
}
