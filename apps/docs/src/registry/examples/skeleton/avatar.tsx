import { Skeleton } from "@soraui/react";

export default function SkeletonAvatarExample() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
      <Skeleton circle width={40} height={40} />
      <div style={{ display: "grid", gap: "0.5rem" }}>
        <Skeleton width={150} height={14} />
        <Skeleton width={100} height={14} />
      </div>
    </div>
  );
}
