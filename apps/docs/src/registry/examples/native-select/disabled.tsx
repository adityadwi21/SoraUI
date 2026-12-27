import { NativeSelect, NativeSelectOption } from "@soraui/react";

export default function NativeSelectDisabledExample() {
  return (
    <NativeSelect aria-label="Status" disabled>
      <NativeSelectOption>Not available</NativeSelectOption>
    </NativeSelect>
  );
}
