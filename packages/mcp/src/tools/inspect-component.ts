import { getComponent } from "../registry/adapter";
import { toExportName, toImportPath } from "../utils/names";

export function handleInspectComponent(params: { name: string }) {
  const component = getComponent(params.name);
  if (!component) {
    throw new Error(
      `Component "${params.name}" not found in SoraUI canonical registry.`,
    );
  }

  const exportName = toExportName(component.name);

  return {
    name: component.name,
    type: component.type,
    level: component.level,
    description: component.description,
    dependencies: component.dependencies,
    tags: component.tags || [],
    installation: {
      cli: `npx @soraui/cli add ${component.name}`,
      npm: `import { ${exportName} } from '${toImportPath(component.name)}';`,
    },
    props: component.props || [
      {
        name: "className",
        type: "string",
        description: "Additional CSS class names",
      },
      { name: "children", type: "ReactNode", description: "Component content" },
    ],
    accessibility: component.accessibility || {
      role: "presentation",
      keyboard: [],
      aria: [],
    },
    tokens: component.tokens || [`--sora-${component.name}-*`],
    example:
      component.example || `<${exportName}>Example Content</${exportName}>`,
  };
}
