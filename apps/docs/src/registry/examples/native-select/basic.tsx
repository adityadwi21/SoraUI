import { NativeSelect, NativeSelectOption } from "@soraui/react";

export default function NativeSelectBasicExample() {
  return (
    <NativeSelect aria-label="Status" defaultValue="">
      <NativeSelectOption value="" disabled>
        Select a status
      </NativeSelectOption>
      <NativeSelectOption value="todo">To do</NativeSelectOption>
      <NativeSelectOption value="doing">In progress</NativeSelectOption>
      <NativeSelectOption value="done">Done</NativeSelectOption>
    </NativeSelect>
  );
}
