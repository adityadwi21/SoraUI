import { Button, ToastProvider, useToast } from "@soraui/react";

function ArchiveButton() {
  const { toast, dismiss } = useToast();

  function archive() {
    const id = toast({
      title: "Conversation archived",
      action: (
        <Button variant="outline" size="sm" onClick={() => dismiss(id)}>
          Undo
        </Button>
      ),
    });
  }

  return (
    <Button variant="outline" onClick={archive}>
      Archive
    </Button>
  );
}

export default function ToastAction() {
  return (
    <ToastProvider>
      <ArchiveButton />
    </ToastProvider>
  );
}
