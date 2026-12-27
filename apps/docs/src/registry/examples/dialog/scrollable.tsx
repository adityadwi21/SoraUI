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
  Typography,
} from "@soraui/react";

export default function DialogScrollableExample() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Read the terms</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rental terms</DialogTitle>
          <DialogDescription>Read these before you book.</DialogDescription>
        </DialogHeader>
        <div
          tabIndex={0}
          role="region"
          aria-label="Rental terms"
          style={{
            display: "grid",
            gap: "1rem",
            maxHeight: "40vh",
            overflowY: "auto",
          }}
        >
          {[
            "Pick-up",
            "Fuel",
            "Damage",
            "Late return",
            "Cancelling",
            "Deposit",
          ].map((title) => (
            <section key={title}>
              <Typography variant="h4" as="h3">
                {title}
              </Typography>
              <Typography variant="body-sm">
                Bring your ID and the card you paid with. Check the vehicle with
                our staff and take photos of any marks before you leave.
              </Typography>
            </section>
          ))}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
