import { CodeBlock, CodeBlockContent } from "@soraui/react";

export default function CodeBlockErrorExample() {
  return (
    <CodeBlock variant="destructive" size="sm" style={{ maxWidth: "34rem" }}>
      <CodeBlockContent>
        {"Error: Cannot find module './menu'\n    at load (src/server.ts:14:9)"}
      </CodeBlockContent>
    </CodeBlock>
  );
}
