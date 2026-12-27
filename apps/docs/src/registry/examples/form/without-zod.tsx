import { useForm } from "react-hook-form";
import { Form, FormField } from "@soraui/react/form";
import { Button, Input } from "@soraui/react";

export default function FormWithoutZodExample() {
  const form = useForm({ defaultValues: { username: "" } });

  return (
    <Form
      form={form}
      onSubmit={() => form.reset()}
      style={{ maxWidth: "22rem" }}
    >
      <FormField
        control={form.control}
        name="username"
        label="Username"
        rules={{
          required: "Type a username.",
          minLength: { value: 3, message: "Use at least 3 characters." },
        }}
      >
        {(field) => <Input {...field} />}
      </FormField>
      <Button type="submit">Create account</Button>
    </Form>
  );
}
