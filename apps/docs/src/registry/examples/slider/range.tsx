import { Slider } from "@soraui/react";

export default function SliderRangeExample() {
  return (
    <Slider
      defaultValue={[25, 60]}
      thumbLabels={["Minimum", "Maximum"]}
      style={{ maxWidth: "20rem" }}
    />
  );
}
