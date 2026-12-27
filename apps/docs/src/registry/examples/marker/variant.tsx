import { Marker, MarkerContent } from "@soraui/react";

export default function MarkerVariantExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "1.5rem",
        width: "100%",
        maxWidth: "26rem",
      }}
    >
      <Marker>
        <MarkerContent>Default</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>Border</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
    </div>
  );
}
