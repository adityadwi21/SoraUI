import {
  Button,
  DirectionProvider,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@soraui/react";

export default function PopoverRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">الأبعاد</Button>
        </PopoverTrigger>
        <PopoverContent>
          <Field>
            <FieldLabel htmlFor="popover-rtl">العرض</FieldLabel>
            <Input id="popover-rtl" defaultValue="100%" />
          </Field>
        </PopoverContent>
      </Popover>
    </DirectionProvider>
  );
}
