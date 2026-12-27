import {
  FieldError,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "@soraui/react";

export default function RadioGroupInvalidExample() {
  return (
    <FieldSet style={{ maxWidth: "20rem" }}>
      <FieldLegend variant="label">Notifications</FieldLegend>
      <RadioGroup aria-invalid="true" aria-describedby="notify-error">
        <RadioGroupItem value="email" aria-invalid="true">
          Email
        </RadioGroupItem>
        <RadioGroupItem value="sms" aria-invalid="true">
          Text message
        </RadioGroupItem>
      </RadioGroup>
      <FieldError id="notify-error">Choose how we can reach you.</FieldError>
    </FieldSet>
  );
}
