import { DirectionProvider, RadioGroup, RadioGroupItem } from "@soraui/react";

export default function RadioGroupRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <RadioGroup defaultValue="hot">
        <RadioGroupItem value="hot">ساخن</RadioGroupItem>
        <RadioGroupItem value="cold">بارد</RadioGroupItem>
      </RadioGroup>
    </DirectionProvider>
  );
}
