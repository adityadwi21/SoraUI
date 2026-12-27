import { CodeBlock, CodeBlockContent } from "@soraui/react";

const code = `const total = items.reduce(
  (sum, item) => sum + item.price,
  0,
);`;

export default function CodeBlockLineNumbersExample() {
  return (
    <CodeBlock style={{ maxWidth: "34rem" }}>
      <CodeBlockContent language="tsx" lineNumbers startLine={12}>
        {code}
      </CodeBlockContent>
    </CodeBlock>
  );
}
