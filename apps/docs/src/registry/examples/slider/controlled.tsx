import { useState } from "react";
import { Slider } from "@soraui/react";

export default function SliderControlled() {
  const [volume, setVolume] = useState(30);

  return (
    <div
      style={{
        display: "grid",
        gap: "0.75rem",
        width: "100%",
        maxWidth: "300px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "0.875rem",
        }}
      >
        <span id="volume-label">Volume</span>
        <span>{volume}%</span>
      </div>
      <Slider
        aria-labelledby="volume-label"
        value={volume}
        onValueChange={setVolume}
      />
    </div>
  );
}
