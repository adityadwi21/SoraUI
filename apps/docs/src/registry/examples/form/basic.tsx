import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormField } from "@soraui/react/form";
import { Button, Checkbox, Input, Textarea } from "@soraui/react";

const schema = z.object({
  email: z.email("Type a full email address."),
  message: z.string().min(10, "Use at least 10 characters."),
  copy: z.boolean(),
});

export default function FormBasicExample() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "", message: "", copy: false },
  });
  const [sent, setSent] = useState("");

  return (
    <Form
      form={form}
      onSubmit={(values) => setSent(values.email)}
      style={{ maxWidth: "26rem" }}
    >
      <FormField control={form.control} name="email" label="Email">
        {(field) => <Input type="email" {...field} />}
      </FormField>
      <FormField
        control={form.control}
        name="message"
        label="Message"
        description="Tell us about your order."
      >
        {(field) => <Textarea rows={4} {...field} />}
      </FormField>
      <FormField
        control={form.control}
        name="copy"
        label="Send me a copy"
        orientation="horizontal"
      >
        {({ value, onChange, ...field }) => (
          <Checkbox checked={value} onCheckedChange={onChange} {...field} />
        )}
      </FormField>
      <Button type="submit" loading={form.formState.isSubmitting}>
        Send
      </Button>
      <p role="status" style={{ margin: 0, fontSize: "0.875rem" }}>
        {sent && `We will answer ${sent}.`}
      </p>
    </Form>
  );
}
