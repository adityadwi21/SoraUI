import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DirectionProvider,
  Input,
} from "@soraui/react";

export default function DialogRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">مشاركة</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>مشاركة الرابط</DialogTitle>
            <DialogDescription>
              يمكن لأي شخص لديه الرابط عرض الصفحة.
            </DialogDescription>
          </DialogHeader>
          <Input
            aria-label="الرابط"
            readOnly
            value="https://kopi.example/menu"
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button>تم</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DirectionProvider>
  );
}
