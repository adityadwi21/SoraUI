import { Check, Circle, X } from "lucide-react";
import {
  Spinner,
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@soraui/react";

export default function TraceStatusExample() {
  return (
    <Trace style={{ maxWidth: "30rem" }}>
      <TraceLine>
        <TraceIcon>
          <Check size={14} />
        </TraceIcon>
        <TraceTitle>Installed packages</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Spinner size={14} />
        </TraceIcon>
        <TraceTitle>Running tests</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <X size={14} />
        </TraceIcon>
        <TraceTitle>Lint failed</TraceTitle>
        <TraceDescription>2 errors</TraceDescription>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <Circle size={14} />
        </TraceIcon>
        <TraceTitle>Deploy</TraceTitle>
      </TraceLine>
    </Trace>
  );
}
