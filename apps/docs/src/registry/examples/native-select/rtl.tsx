import {
  DirectionProvider,
  NativeSelect,
  NativeSelectOption,
} from "@soraui/react";

export default function NativeSelectRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <NativeSelect aria-label="الحالة">
        <NativeSelectOption>قيد التنفيذ</NativeSelectOption>
        <NativeSelectOption>مكتمل</NativeSelectOption>
      </NativeSelect>
    </DirectionProvider>
  );
}
