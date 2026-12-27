import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@soraui/react";

export default function DialogNoCloseButtonExample() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Your order is on its way</DialogTitle>
          <DialogDescription>
            Press Escape or click outside to close this.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
