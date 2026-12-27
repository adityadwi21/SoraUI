import {
  Field,
  FieldDescription,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@soraui/react";

export default function FieldSelectExample() {
  return (
    <Field style={{ maxWidth: "22rem" }}>
      <FieldLabel htmlFor="department">Department</FieldLabel>
      <Select placeholder="Choose a department">
        <SelectTrigger id="department">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="design">Design</SelectItem>
          <SelectItem value="sales">Sales</SelectItem>
          <SelectItem value="support">Support</SelectItem>
        </SelectContent>
      </Select>
      <FieldDescription>It decides who gets your request.</FieldDescription>
    </Field>
  );
}
