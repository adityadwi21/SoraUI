import { Slider } from "@soraui/react";

export default function SliderDisabledExample() {
  return (
    <Slider
      aria-label="Brightness"
      defaultValue={40}
      disabled
      style={{ maxWidth: "300px" }}
    />
  );
}
