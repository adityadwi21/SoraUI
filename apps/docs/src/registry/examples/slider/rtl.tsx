import { DirectionProvider, Slider } from "@soraui/react";

export default function SliderRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Slider
        defaultValue={40}
        aria-label="مستوى الصوت"
        style={{ maxWidth: "20rem" }}
      />
    </DirectionProvider>
  );
}
