/** The page of tailwind.spec.ts: an app that styles SoraUI with Tailwind. */
import { createRoot } from "react-dom/client";
import "./tailwind.css";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  Button,
  Card,
  Input,
  PaginationNext,
  Skeleton,
  ThemeScope,
} from "@soraui/react";

createRoot(document.getElementById("root")!).render(
  <>
    <Button>Plain</Button>
    <Button className="rounded-none bg-red-500 px-10 hover:bg-green-500">
      Styled
    </Button>
    <Input aria-label="Plain input" />
    <Input aria-label="Styled input" className="border-4 bg-red-500" />
    <Card data-testid="card" className="p-10">
      Card
    </Card>
    <Skeleton data-testid="skeleton" className="h-20" />
    <PaginationNext href="#next" className="hidden" />
    <ThemeScope theme="sky">
      <div data-testid="sky" className="rounded-lg bg-primary">
        Sky
      </div>
    </ThemeScope>
    <ThemeScope theme="midnight">
      <div data-testid="midnight" className="rounded-lg bg-primary">
        Midnight
      </div>
    </ThemeScope>
    <AlertDialog defaultOpen>
      <AlertDialogContent size="sm" className="p-10">
        <AlertDialogTitle className="text-red-500">Delete it?</AlertDialogTitle>
        <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
        <AlertDialogAction variant="destructive" className="bg-red-500">
          Delete
        </AlertDialogAction>
      </AlertDialogContent>
    </AlertDialog>
  </>,
);
