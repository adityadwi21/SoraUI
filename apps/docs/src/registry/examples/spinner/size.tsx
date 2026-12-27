import { Spinner } from "@soraui/react";

export default function SpinnerSizeExample() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <Spinner size={12} />
      <Spinner size={16} />
      <Spinner size={24} />
      <Spinner size={32} />
    </div>
  );
}
