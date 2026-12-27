import { CodeBlock, CodeBlockContent } from "@soraui/react";

export default function CodeBlockWrapExample() {
  return (
    <CodeBlock style={{ maxWidth: "24rem" }}>
      <CodeBlockContent wrap language="bash">
        {
          "curl https://api.kopi.example/v1/orders?status=paid&limit=50 --header 'Accept: application/json'"
        }
      </CodeBlockContent>
    </CodeBlock>
  );
}
