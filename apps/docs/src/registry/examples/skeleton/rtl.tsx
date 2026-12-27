import { DirectionProvider, Skeleton } from "@soraui/react";

export default function SkeletonRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Skeleton
          style={{ width: "3rem", height: "3rem", borderRadius: "50%" }}
        />
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <Skeleton style={{ width: "14rem", height: "1rem" }} />
          <Skeleton style={{ width: "10rem", height: "1rem" }} />
        </div>
      </div>
    </DirectionProvider>
  );
}
