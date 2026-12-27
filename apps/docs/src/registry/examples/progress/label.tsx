import { Progress } from "@soraui/react";

export default function ProgressLabelExample() {
  return (
    <div
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "320px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.875rem",
        }}
      >
        <span id="upload-label">Uploading photos</span>
        <span>12 of 18</span>
      </div>
      <Progress aria-labelledby="upload-label" value={12} max={18} />
    </div>
  );
}
