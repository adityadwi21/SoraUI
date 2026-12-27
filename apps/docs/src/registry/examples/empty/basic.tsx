import { FolderPlus } from "lucide-react";
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@soraui/react";

export default function EmptyBasicExample() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderPlus size={20} />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>
          Create your first project, or import one that you already have.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Button>Create project</Button>
          <Button variant="outline">Import</Button>
        </div>
      </EmptyContent>
    </Empty>
  );
}
