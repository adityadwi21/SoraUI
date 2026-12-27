import { Calculator, Globe } from "lucide-react";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@soraui/react";

export default function TraceCollapsibleExample() {
  return (
    <TraceCollapsible defaultOpen style={{ width: "100%", maxWidth: "30rem" }}>
      <TraceCollapsibleTrigger>Worked for 12 seconds</TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>
          <TraceLine>
            <TraceIcon>
              <Globe size={14} />
            </TraceIcon>
            <TraceTitle>Opened 3 pages</TraceTitle>
          </TraceLine>
          <TraceLine>
            <TraceIcon>
              <Calculator size={14} />
            </TraceIcon>
            <TraceTitle>Compared the prices</TraceTitle>
          </TraceLine>
        </Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  );
}
