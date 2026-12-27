import {
  Field,
  FieldError,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@soraui/react";

export default function SelectInvalidExample() {
  return (
    <Field invalid style={{ maxWidth: "16rem" }}>
      <FieldLabel htmlFor="fruit">Fruit</FieldLabel>
      <Select placeholder="Choose a fruit">
        <SelectTrigger id="fruit" aria-invalid="true">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="mango">Mango</SelectItem>
          <SelectItem value="papaya">Papaya</SelectItem>
        </SelectContent>
      </Select>
      <FieldError>Choose a fruit.</FieldError>
    </Field>
  );
}
