import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@soraui/react";

export default function CodeBlockDiffExample() {
  return (
    <CodeBlock style={{ maxWidth: "34rem" }}>
      <CodeBlockHeader>
        <CodeBlockTitle>package.json</CodeBlockTitle>
      </CodeBlockHeader>
      <CodeBlockContent>
        <CodeBlockLine>{"{"}</CodeBlockLine>
        <CodeBlockLine variant="removed">
          {'  "version": "0.1.0",'}
        </CodeBlockLine>
        <CodeBlockLine variant="added">{'  "version": "0.2.0",'}</CodeBlockLine>
        <CodeBlockLine variant="highlighted">
          {'  "private": true'}
        </CodeBlockLine>
        <CodeBlockLine>{"}"}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  );
}
