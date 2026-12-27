import { useState } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@soraui/react";

export default function DialogControlled() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);

  function send() {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setOpen(false);
    }, 1200);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Send invoice</Button>
      </DialogTrigger>
      <DialogContent closeOnOverlayClick={false}>
        <DialogHeader>
          <DialogTitle>Send invoice 0042?</DialogTitle>
          <DialogDescription>
            It goes to finance@kopi.example.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button loading={sending} onClick={send}>
            Send
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
