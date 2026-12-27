import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@soraui/react";

export default function NativeSelectGroupsExample() {
  return (
    <NativeSelect aria-label="Department" defaultValue="frontend">
      <NativeSelectOptGroup label="Engineering">
        <NativeSelectOption value="frontend">Frontend</NativeSelectOption>
        <NativeSelectOption value="backend">Backend</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Sales">
        <NativeSelectOption value="accounts">Accounts</NativeSelectOption>
        <NativeSelectOption value="support">Support</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  );
}
