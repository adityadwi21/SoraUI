// Components whose export name is not a plain PascalCase of the registry name
const EXPORT_NAMES: Record<string, string> = { "input-otp": "InputOTP" };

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
