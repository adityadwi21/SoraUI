import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
  RadioGroup,
  RadioGroupItem,
} from "@soraui/react";

export default function FieldChoiceCardExample() {
  return (
    <RadioGroup defaultValue="cloud" style={{ maxWidth: "24rem" }}>
      <FieldLabel htmlFor="choice-cloud">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Cloud</FieldTitle>
            <FieldDescription>We run it for you.</FieldDescription>
          </FieldContent>
          <RadioGroupItem id="choice-cloud" value="cloud" aria-label="Cloud" />
        </Field>
      </FieldLabel>
      <FieldLabel htmlFor="choice-own">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Your own server</FieldTitle>
            <FieldDescription>You install and update it.</FieldDescription>
          </FieldContent>
          <RadioGroupItem
            id="choice-own"
            value="own"
            aria-label="Your own server"
          />
        </Field>
      </FieldLabel>
    </RadioGroup>
  );
}
