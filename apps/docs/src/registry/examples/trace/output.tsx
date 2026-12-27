import { Terminal } from "lucide-react";
import {
  CodeBlock,
  CodeBlockContent,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
} from "@soraui/react";

export default function TraceOutputExample() {
  return (
    <TraceCollapsible style={{ width: "100%", maxWidth: "30rem" }}>
      <TraceCollapsibleTrigger>
        <Terminal size={14} /> Ran npm test
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <CodeBlock size="sm">
          <CodeBlockContent>
            {"Test files  4 passed\nTests      31 passed"}
          </CodeBlockContent>
        </CodeBlock>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  );
}
