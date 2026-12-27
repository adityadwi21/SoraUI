import { Field, FieldError, InputOTP } from "@soraui/react";

export default function InputOtpInvalidExample() {
  return (
    <Field invalid>
      <InputOTP length={4} defaultValue="1234" aria-invalid="true" />
      <FieldError>This code is not right. Try again.</FieldError>
    </Field>
  );
}
