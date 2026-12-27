import { Button, ToastProvider, useToast } from "@soraui/react";

function Buttons() {
  const { toast } = useToast();

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: "Report queued",
            description: "We email it when it is ready.",
          })
        }
      >
        Default
      </Button>
      <Button
        variant="outline"
        onClick={() => toast({ variant: "success", title: "Payment received" })}
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            variant: "destructive",
            title: "Upload failed",
            description: "The file is larger than 5 MB.",
          })
        }
      >
        Destructive
      </Button>
    </div>
  );
}

export default function ToastVariants() {
  return (
    <ToastProvider>
      <Buttons />
    </ToastProvider>
  );
}
