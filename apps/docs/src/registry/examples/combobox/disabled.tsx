import { Combobox } from "@soraui/react";

export default function ComboboxDisabledExample() {
  return (
    <Combobox
      aria-label="Branch"
      placeholder="Choose a city first"
      disabled
      options={[]}
      style={{ maxWidth: "280px" }}
    />
  );
}
