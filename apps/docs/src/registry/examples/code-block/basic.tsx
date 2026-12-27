import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@soraui/react";

const code = `export function greet(name: string) {
  // Falls back to a friendly default
  return \`Hello, \${name || "friend"}!\`;
}`;

export default function CodeBlockBasicExample() {
  return (
    <CodeBlock style={{ maxWidth: "34rem" }}>
      <CodeBlockHeader>
        <CodeBlockTitle>greet.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent language="tsx">{code}</CodeBlockContent>
    </CodeBlock>
  );
}
