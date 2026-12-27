import { CodeBlock, CodeBlockContent } from "@soraui/react";

const code = Array.from({ length: 40 }, (_, i) => `step(${i + 1});`).join("\n");

export default function CodeBlockScrollExample() {
  return (
    <CodeBlock style={{ maxWidth: "24rem" }}>
      <CodeBlockContent
        language="tsx"
        lineNumbers
        style={{ maxHeight: "12rem", overflow: "auto" }}
      >
        {code}
      </CodeBlockContent>
    </CodeBlock>
  );
}
