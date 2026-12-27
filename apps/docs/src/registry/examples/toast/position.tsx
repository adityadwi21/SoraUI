import { Bell } from "lucide-react";
import { Button, ToastProvider, useToast } from "@soraui/react";

function ShowButton() {
  const { toast } = useToast();
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast({ title: "Order received", icon: <Bell size={16} /> })
      }
    >
      Show at the top
    </Button>
  );
}

export default function ToastPositionExample() {
  return (
    <ToastProvider position="top-center">
      <ShowButton />
    </ToastProvider>
  );
}
