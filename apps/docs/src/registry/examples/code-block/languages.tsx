import {
  CodeBlock,
  CodeBlockContent,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@soraui/react";

const samples = {
  json: `{ "name": "kopi", "open": true }`,
  css: `.card {\n  color: var(--ui-foreground);\n}`,
  bash: `npm install @soraui/react # adds the package`,
} as const;

export default function CodeBlockLanguagesExample() {
  return (
    <Tabs defaultValue="json" style={{ width: "100%", maxWidth: "34rem" }}>
      <TabsList>
        <TabsTrigger value="json">JSON</TabsTrigger>
        <TabsTrigger value="css">CSS</TabsTrigger>
        <TabsTrigger value="bash">Bash</TabsTrigger>
      </TabsList>
      {(["json", "css", "bash"] as const).map((language) => (
        <TabsContent key={language} value={language}>
          <CodeBlock>
            <CodeBlockContent language={language}>
              {samples[language]}
            </CodeBlockContent>
          </CodeBlock>
        </TabsContent>
      ))}
    </Tabs>
  );
}
