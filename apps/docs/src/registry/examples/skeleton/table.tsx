import { Skeleton } from "@soraui/react";

export default function SkeletonTableExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.75rem",
        width: "100%",
        maxWidth: "400px",
      }}
    >
      {[0, 1, 2, 3].map((row) => (
        <div
          key={row}
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "1rem",
          }}
        >
          <Skeleton height={14} />
          <Skeleton height={14} />
          <Skeleton height={14} />
        </div>
      ))}
    </div>
  );
}
