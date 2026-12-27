import {
  Button,
  DirectionProvider,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@soraui/react";

export default function SheetRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">فتح</Button>
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>تعديل الملف</SheetTitle>
            <SheetDescription>احفظ التغييرات عند الانتهاء.</SheetDescription>
          </SheetHeader>
          <SheetFooter>
            <SheetClose asChild>
              <Button>حفظ</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </DirectionProvider>
  );
}
