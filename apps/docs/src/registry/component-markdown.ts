import { withImports } from "./example-imports";
import type { ComponentDoc, PropDefinition } from "./types";
import {
  getCompositionSnippet,
  getImportSnippet,
  getMinimalUsageSnippet,
} from "./usage-snippets";

const cell = (text: string) => text.replace(/\|/g, "\\|");

function propTable(part: string, props: PropDefinition[]): string {
  const rows = props.map(
    (prop) =>
      `| \`${prop.name}\`${prop.required ? " (required)" : ""} | \`${cell(prop.type)}\` | ${prop.default ? `\`${cell(prop.default)}\`` : "None"} | ${cell(prop.description)} |`,
  );
  return [
    `### ${part}`,
    "",
    "| Prop | Type | Default | Description |",
    "| --- | --- | --- | --- |",
    ...rows,
  ].join("\n");
}

/** Packages that only this component needs, such as recharts. */
const optionalPackages = (doc: ComponentDoc) =>
  doc.dependencies
    .filter((name) => !name.startsWith("@soraui/"))
    .map((name) => ` ${name}`)
    .join("");

/** A component page as Markdown: for "Copy page" and for content/components. */
export function componentMarkdown(doc: ComponentDoc): string {
  const composition = getCompositionSnippet(doc.id) ?? doc.composition;
  const examples = doc.examples.map((example) => ({
    ...example,
    code: withImports(example.code),
  }));
  const usesIcons = examples.some(({ code }) =>
    code.includes('"lucide-react"'),
  );
  const parts = [...new Set(doc.props.map((prop) => prop.part ?? doc.name))];

  return [
    `# ${doc.name}`,
    doc.description,
    "## Installation",
    `\`\`\`bash\n# Copy the source into your project\nnpx @soraui/cli add ${doc.id}\n\n# Or install the package\nnpm install @soraui/react @soraui/core @soraui/hooks${optionalPackages(doc)}\n${usesIcons ? "\n# Icons used in the examples below\nnpm install lucide-react\n" : ""}\`\`\``,
    "## Usage",
    `\`\`\`tsx\n${getImportSnippet(doc)}\n\n${getMinimalUsageSnippet(doc)}\n\`\`\``,
    composition && `## Composition\n\n\`\`\`text\n${composition}\n\`\`\``,
    doc.examples.length > 0 && "## Examples",
    ...examples.map((example) =>
      [
        `### ${example.title}`,
        example.description,
        `\`\`\`tsx\n${example.code}\n\`\`\``,
      ]
        .filter(Boolean)
        .join("\n\n"),
    ),
    parts.length > 0 && "## API reference",
    ...parts.map((part) =>
      propTable(
        part,
        doc.props.filter((prop) => (prop.part ?? doc.name) === part),
      ),
    ),
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n");
}
