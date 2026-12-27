import {
  ButtonGroup,
  Input,
  NativeSelect,
  NativeSelectOption,
} from "@soraui/react";

export default function ButtonGroupSelectExample() {
  return (
    <ButtonGroup style={{ maxWidth: "20rem" }}>
      <NativeSelect aria-label="Currency" defaultValue="IDR">
        <NativeSelectOption>IDR</NativeSelectOption>
        <NativeSelectOption>USD</NativeSelectOption>
        <NativeSelectOption>EUR</NativeSelectOption>
      </NativeSelect>
      <Input aria-label="Amount" inputMode="decimal" placeholder="10.000" />
    </ButtonGroup>
  );
}
