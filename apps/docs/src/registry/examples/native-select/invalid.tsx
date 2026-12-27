import {
  Field,
  FieldError,
  FieldLabel,
  NativeSelect,
  NativeSelectOption,
} from "@soraui/react";

export default function NativeSelectInvalidExample() {
  return (
    <Field invalid style={{ maxWidth: "16rem" }}>
      <FieldLabel htmlFor="native-role">Role</FieldLabel>
      <NativeSelect id="native-role" aria-invalid="true" defaultValue="">
        <NativeSelectOption value="" disabled>
          Select a role
        </NativeSelectOption>
        <NativeSelectOption value="admin">Admin</NativeSelectOption>
      </NativeSelect>
      <FieldError>Choose a role to continue.</FieldError>
    </Field>
  );
}
