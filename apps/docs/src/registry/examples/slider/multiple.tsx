import { Slider } from "@soraui/react";

export default function SliderMultipleExample() {
  return (
    <Slider
      defaultValue={[10, 40, 80]}
      step={5}
      thumbLabels={["Low", "Medium", "High"]}
      style={{ maxWidth: "20rem" }}
    />
  );
}
