import embeddedRegistry from "./canonical-registry.json";

export interface RegistryItem {
  name: string;
  type?: string;
  level?: number;
  description: string;
  dependencies?: string[];
  tags?: string[];
}

export interface BlockItem {
  id: string;
  name: string;
  category: string;
  dependencies: string[];
}

export interface TemplateItem {
  id: string;
  name: string;
  category: string;
  blocks: string[];
  dependencies: string[];
}

export interface ThemeItem {
  id: string;
  label: string;
  mode: "light" | "dark";
}

export const ALL_COMPONENTS: RegistryItem[] = embeddedRegistry.components.map(
  (c: any) => ({
    name: c.name,
    type: c.type || "registry:ui",
    level: c.level || 1,
    description: c.description || "",
    dependencies: c.dependencies || [],
    tags: [c.name, c.type, ...(c.dependencies || [])],
  }),
);

export const ALL_BLOCKS: BlockItem[] = embeddedRegistry.blocks.map(
  (b: any) => ({
    id: b.id,
    name: b.name,
    category: b.category,
    dependencies: b.dependencies || [],
  }),
);

export const ALL_TEMPLATES: TemplateItem[] = embeddedRegistry.templates.map(
  (t: any) => ({
    id: t.id,
    name: t.name,
    category: t.category,
    blocks: t.blocks || [],
    dependencies: t.dependencies || [],
  }),
);

export const ALL_THEMES: ThemeItem[] = (embeddedRegistry.themes || []).map(
  (th: any) => ({
    id: th.id,
    label: th.label,
    mode: th.mode,
  }),
);

/**
 * Generates theme CSS snippet. With `tailwind`, SoraUI goes into a cascade
 * layer, so that Tailwind classes win over it.
 */
export function getThemeCSS(themeId: string, tailwind = false): string {
  return `/* SoraUI Theme Tokens — ${themeId} */
@import '@soraui/core/theme/presets/${themeId}.css';
@import '@soraui/react/${tailwind ? "tailwind.css" : "styles"}';
`;
}
