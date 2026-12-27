import { Slider } from "@soraui/react";

export default function SliderVerticalExample() {
  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      <Slider orientation="vertical" defaultValue={50} aria-label="Bass" />
      <Slider orientation="vertical" defaultValue={25} aria-label="Treble" />
    </div>
  );
}
