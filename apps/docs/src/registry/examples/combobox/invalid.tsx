import { Combobox, Field, FieldError, FieldTitle } from "@soraui/react";

export default function ComboboxInvalidExample() {
  return (
    <Field invalid style={{ maxWidth: "20rem" }}>
      <FieldTitle>City</FieldTitle>
      <Combobox
        aria-invalid="true"
        aria-label="City"
        placeholder="Choose a city"
        options={[
          { value: "bandung", label: "Bandung" },
          { value: "surabaya", label: "Surabaya" },
        ]}
      />
      <FieldError>Choose a city we deliver to.</FieldError>
    </Field>
  );
}
