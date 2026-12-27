import { Skeleton } from "@soraui/react";

export default function SkeletonFormExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "1.25rem",
        width: "100%",
        maxWidth: "320px",
      }}
    >
      <div style={{ display: "grid", gap: "0.5rem" }}>
        <Skeleton width={80} height={14} />
        <Skeleton width="100%" height={36} />
      </div>
      <div style={{ display: "grid", gap: "0.5rem" }}>
        <Skeleton width={110} height={14} />
        <Skeleton width="100%" height={36} />
      </div>
      <Skeleton width={96} height={36} />
    </div>
  );
}
