import { Separator } from "@soraui/react";

export default function SeparatorListExample() {
  return (
    <dl
      style={{
        display: "grid",
        gap: "0.5rem",
        margin: 0,
        width: "100%",
        maxWidth: "320px",
        fontSize: "0.875rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <dt>Subtotal</dt>
        <dd style={{ margin: 0 }}>Rp240.000</dd>
      </div>
      <Separator />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <dt>Shipping</dt>
        <dd style={{ margin: 0 }}>Rp18.000</dd>
      </div>
      <Separator />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontWeight: 500,
        }}
      >
        <dt>Total</dt>
        <dd style={{ margin: 0 }}>Rp258.000</dd>
      </div>
    </dl>
  );
}
