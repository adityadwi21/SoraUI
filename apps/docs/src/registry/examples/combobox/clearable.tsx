import { Combobox } from "@soraui/react";

export default function ComboboxClearableExample() {
  return (
    <Combobox
      aria-label="Courier"
      placeholder="Find a courier"
      clearable
      defaultValue="jne"
      options={[
        { value: "jne", label: "JNE" },
        { value: "sicepat", label: "SiCepat" },
        { value: "anteraja", label: "AnterAja" },
      ]}
      style={{ maxWidth: "280px" }}
    />
  );
}
