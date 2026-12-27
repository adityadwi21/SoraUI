import { Button, ToastProvider, useToast } from "@soraui/react";

function SaveButton() {
  const { promise } = useToast();
  const save = () =>
    new Promise<string>((resolve) =>
      setTimeout(() => resolve("Morning blend"), 2000),
    );
  return (
    <Button
      variant="outline"
      onClick={() =>
        promise(save(), {
          loading: "Saving...",
          success: (name) => `${name} was saved`,
          error: "Could not save. Try again.",
        })
      }
    >
      Save
    </Button>
  );
}

export default function ToastPromiseExample() {
  return (
    <ToastProvider>
      <SaveButton />
    </ToastProvider>
  );
}
