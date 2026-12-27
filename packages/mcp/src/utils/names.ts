// Components whose export name is not a plain PascalCase of the registry name
const EXPORT_NAMES: Record<string, string> = {
  chart: "ChartContainer",
  direction: "DirectionProvider",
  "input-otp": "InputOTP",
  resizable: "ResizablePanelGroup",
};

/** Registry id or display name -> the name exported by @soraui/react. */
export function toExportName(name: string): string {
  return (
    EXPORT_NAMES[name] ??
    name
      .split(/[\s-]+/)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join("")
  );
}

/** Components that need an extra package have an entry point of their own. */
const OPTIONAL_ENTRIES = new Set(["chart", "form", "data-grid"]);

export function toImportPath(name: string): string {
  return OPTIONAL_ENTRIES.has(name)
    ? `@soraui/react/${name}`
    : "@soraui/react";
}
