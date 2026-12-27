import * as SoraUI from "@soraui/react";

const REACT_HOOKS = /\b(use(?:State|Effect|Ref|Id|Memo|Callback))\(/g;

function importLine(names: string[], from: string): string {
  const line = `import { ${names.join(", ")} } from "${from}";`;
  return line.length <= 80
    ? line
    : `import {\n${names.map((name) => `  ${name},\n`).join("")}} from "${from}";`;
}

/**
 * Puts the imports an example needs in front of its code, so what people copy
 * runs as it is. Names that @soraui/react does not export are Lucide icons.
 */
export function withImports(code: string): string {
  if (/^import /m.test(code)) return code;

  const used = new Set<string>();
  for (const [, name] of code.matchAll(/<([A-Z]\w*)/g)) used.add(name!);
  for (const [, name] of code.matchAll(/\b(use[A-Z]\w*)\(/g)) used.add(name!);
  // Icons passed by name, such as `icon: Settings`.
  for (const [, name] of code.matchAll(/\bicon: ([A-Z]\w*)/g)) used.add(name!);
  for (const [, name] of code.matchAll(/\b(?:function|const) (\w+)/g))
    used.delete(name!);

  const hooks = [...new Set([...code.matchAll(REACT_HOOKS)].map((m) => m[1]!))];
  hooks.forEach((hook) => used.delete(hook));

  const names = [...used].sort();
  const sora = names.filter((name) => name in SoraUI);
  const icons = names.filter((name) => !(name in SoraUI));

  const lines = [
    /\bReact\.(?!js\b)/.test(code) && 'import * as React from "react";',
    hooks.length > 0 && importLine(hooks, "react"),
    icons.length > 0 && importLine(icons, "lucide-react"),
    sora.length > 0 && importLine(sora, "@soraui/react"),
  ].filter(Boolean);

  return lines.length > 0 ? `${lines.join("\n")}\n\n${code}` : code;
}
