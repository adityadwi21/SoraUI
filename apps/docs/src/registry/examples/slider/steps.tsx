import { Slider } from "@soraui/react";

export default function SliderStepsExample() {
  return (
    <Slider
      aria-label="Discount"
      min={0}
      max={50}
      step={10}
      defaultValue={20}
      style={{ maxWidth: "300px" }}
    />
  );
}
