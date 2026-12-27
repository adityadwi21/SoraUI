import { Skeleton } from "@soraui/react";

export default function SkeletonTextExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "320px",
      }}
    >
      <Skeleton width="100%" height={14} />
      <Skeleton width="100%" height={14} />
      <Skeleton width="70%" height={14} />
    </div>
  );
}
