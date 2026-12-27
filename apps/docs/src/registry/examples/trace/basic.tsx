import { FileText, Pencil, Search } from "lucide-react";
import {
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@soraui/react";

export default function TraceBasicExample() {
  return (
    <Trace style={{ maxWidth: "30rem" }}>
      <TraceLine>
        <TraceIcon>
          <Search size={14} />
        </TraceIcon>
        <TraceTitle>Searched the project</TraceTitle>
        <TraceDescription>12 results</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <FileText size={14} />
        </TraceIcon>
        <TraceTitle>Read menu.ts</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Pencil size={14} />
        </TraceIcon>
        <TraceTitle>Editing menu.ts</TraceTitle>
      </TraceLine>
    </Trace>
  );
}
